/** How much of an image's width and height to show so that it fills a frame, like `background-size: cover`. */
export function coverScale(imageAspect: number, frameAspect: number): [x: number, y: number] {
  return frameAspect < imageAspect
    ? [frameAspect / imageAspect, 1]
    : [1, imageAspect / frameAspect];
}
