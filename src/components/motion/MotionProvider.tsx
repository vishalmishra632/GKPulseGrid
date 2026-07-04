"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";
import { motionDuration, motionEasing } from "@/lib/design-tokens";

/** App-level motion context. `reducedMotion="user"` makes every Motion
 *  component honour prefers-reduced-motion without per-component checks. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ duration: motionDuration.base, ease: motionEasing.outExpo }}
    >
      {children}
    </MotionConfig>
  );
}
