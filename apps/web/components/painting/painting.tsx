"use client";

import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { Suspense, useEffect, useMemo } from "react";
import { NoBlending, ShaderMaterial, TextureLoader, Vector2, type Texture } from "three";
import { useTheme } from "@/components/theme";
import { coverScale } from "./cover-scale";
import { RippleField } from "./ripple-field";

const paintings = { light: "/img/wanderer-cdf.jpeg", dark: "/img/wlop-1.jpg" };

/** A painting behind the home page, only visible where the pointer has left ripples. */
export default function Painting() {
  const { theme } = useTheme();

  return (
    <div className="pointer-events-none fixed inset-0" aria-hidden data-testid="painting">
      {/* Canvas turns pointer events back on for itself, which would block the menu button. */}
      <Canvas dpr={1} flat style={{ pointerEvents: "none" }}>
        <Suspense fallback={null}>
          <RippledPainting src={paintings[theme]} />
        </Suspense>
      </Canvas>
    </div>
  );
}

function RippledPainting({ src }: { src: string }) {
  const [painting, brush] = useLoader(TextureLoader, [src, "/img/brush.png"]) as [Texture, Texture];
  const ripples = useMemo(() => new RippleField(brush), [brush]);
  const material = useMemo(() => createMaterial(painting, ripples.texture), [painting, ripples]);

  useEffect(() => {
    const stopListening = ripples.listen();
    return () => {
      stopListening();
      ripples.dispose();
    };
  }, [ripples]);

  useEffect(() => () => material.dispose(), [material]);

  useFrame(({ gl, size }) => {
    ripples.draw(gl);
    const { width, height } = painting.image as HTMLImageElement;
    const [x, y] = coverScale(width / height, size.width / size.height);
    (material.uniforms.u_uv_scale?.value as Vector2).set(x, y);
  });

  return (
    <mesh material={material} frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
    </mesh>
  );
}

function createMaterial(painting: Texture, ripples: Texture): ShaderMaterial {
  return new ShaderMaterial({
    blending: NoBlending,
    depthTest: false,
    uniforms: {
      u_painting: { value: painting },
      u_ripples: { value: ripples },
      u_uv_scale: { value: new Vector2(1, 1) },
    },
    vertexShader: /* glsl */ `
      varying vec2 v_uv;

      void main() {
        v_uv = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D u_painting;
      uniform sampler2D u_ripples;
      uniform vec2 u_uv_scale;
      varying vec2 v_uv;

      const float PI = 3.141592653589;

      void main() {
        float ripple = texture2D(u_ripples, v_uv).r;
        float theta = ripple * 2.0 * PI;
        vec2 bent = v_uv + vec2(sin(theta), cos(theta)) * ripple * 0.1;
        vec3 colour = texture2D(u_painting, (bent - 0.5) * u_uv_scale + 0.5).rgb;
        float alpha = ripple * 1.4;
        gl_FragColor = vec4(colour * alpha, alpha);
      }
    `,
  });
}
