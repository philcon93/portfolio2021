"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";

const Painting = dynamic(() => import("./painting"), { ssr: false });

let webgl: boolean | undefined;

function hasWebGL(): boolean {
  webgl ??= document.createElement("canvas").getContext("webgl2") !== null;
  return webgl;
}

const never = () => () => undefined;

/** The painting is a bonus: without WebGL the page still works, just plain. */
export function PaintingLoader() {
  const supported = useSyncExternalStore(never, hasWebGL, () => false);
  return supported ? <Painting /> : null;
}
