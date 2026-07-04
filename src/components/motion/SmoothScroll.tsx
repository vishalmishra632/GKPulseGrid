"use client";

import { ReactLenis } from "lenis/react";
import { useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

/** App-level Lenis smooth scroll. Stays mounted for a stable scroll context and
 *  simply turns smoothing off when the user prefers reduced motion. */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <ReactLenis
      root
      options={{
        smoothWheel: !prefersReducedMotion,
        lerp: prefersReducedMotion ? 1 : 0.1,
        anchors: { offset: -80 },
      }}
    >
      {children}
    </ReactLenis>
  );
}
