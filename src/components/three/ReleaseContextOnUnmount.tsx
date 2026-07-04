"use client";

import { useThree } from "@react-three/fiber";
import { useEffect } from "react";

/** Frees the WebGL context when the Canvas unmounts so multiple 3D scenes across
 *  a session don't exhaust the browser's context cap (which blanks canvases). */
export function ReleaseContextOnUnmount() {
  const gl = useThree((state) => state.gl);
  useEffect(
    () => () => {
      try {
        gl.forceContextLoss();
      } catch {
        // Some browsers throw if the context is already gone — safe to ignore.
      }
    },
    [gl],
  );
  return null;
}
