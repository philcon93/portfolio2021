import {
  AdditiveBlending,
  Mesh,
  MeshBasicMaterial,
  OrthographicCamera,
  PlaneGeometry,
  Scene,
  Vector2,
  WebGLRenderTarget,
  type Texture,
  type WebGLRenderer,
} from "three";

const MAX_RIPPLES = 500;
const RIPPLE_SIZE = 64;
/** How far the pointer must move in one frame, in pixels, to leave a ripple. */
const MIN_MOVE = 5;

/**
 * Leaves a trail of fading ripples behind the pointer and draws them to a texture, which the
 * painting reads to decide where, and how bent, it shows through.
 */
export class RippleField {
  private readonly scene = new Scene();
  private readonly camera = new OrthographicCamera(-1, 1, 1, -1, -1000, 1000);
  private readonly target = new WebGLRenderTarget(1, 1);
  private readonly geometry = new PlaneGeometry(RIPPLE_SIZE, RIPPLE_SIZE);
  private readonly ripples: Mesh<PlaneGeometry, MeshBasicMaterial>[];
  private readonly pointer = new Vector2();
  private readonly previousPointer = new Vector2();
  private next = 0;

  constructor(brush: Texture) {
    this.ripples = Array.from({ length: MAX_RIPPLES }, () => {
      const material = new MeshBasicMaterial({
        map: brush,
        transparent: true,
        blending: AdditiveBlending,
        depthTest: false,
        depthWrite: false,
      });
      const ripple = new Mesh(this.geometry, material);
      ripple.rotation.z = 2 * Math.PI * Math.random();
      ripple.visible = false;
      return ripple;
    });
    this.scene.add(...this.ripples);
    this.resize();
  }

  get texture(): Texture {
    return this.target.texture;
  }

  /** Listens to the whole window, so ripples follow the pointer over text and links too. */
  listen(): () => void {
    const onMouseMove = (event: MouseEvent) => this.moveTo(event.clientX, event.clientY);
    const onTouchMove = (event: TouchEvent) => {
      const touch = event.touches[0];
      if (touch) this.moveTo(touch.clientX, touch.clientY);
    };
    const onResize = () => this.resize();
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("resize", onResize);
    };
  }

  draw(renderer: WebGLRenderer): void {
    this.addRipple();
    renderer.setRenderTarget(this.target);
    renderer.render(this.scene, this.camera);
    renderer.setRenderTarget(null);
    this.fade();
  }

  dispose(): void {
    this.target.dispose();
    this.geometry.dispose();
    for (const ripple of this.ripples) ripple.material.dispose();
  }

  private moveTo(clientX: number, clientY: number): void {
    this.pointer.set(clientX - window.innerWidth / 2, window.innerHeight / 2 - clientY);
  }

  private resize(): void {
    const { innerWidth: width, innerHeight: height } = window;
    this.camera.left = -width / 2;
    this.camera.right = width / 2;
    this.camera.top = height / 2;
    this.camera.bottom = -height / 2;
    this.camera.updateProjectionMatrix();
    this.target.setSize(width, height);
  }

  private addRipple(): void {
    const ripple = this.ripples[this.next];
    if (ripple && this.pointer.distanceTo(this.previousPointer) > MIN_MOVE) {
      ripple.visible = true;
      ripple.position.set(this.pointer.x, this.pointer.y, 0);
      ripple.scale.setScalar(0.2);
      ripple.material.opacity = 0.5;
      this.next = (this.next + 1) % MAX_RIPPLES;
    }
    this.previousPointer.copy(this.pointer);
  }

  private fade(): void {
    for (const ripple of this.ripples) {
      if (!ripple.visible) continue;
      ripple.rotation.z += 0.02;
      ripple.scale.setScalar(0.98 * ripple.scale.x + 0.17);
      ripple.material.opacity *= 0.97;
      if (ripple.material.opacity < 0.002) ripple.visible = false;
    }
  }
}
