"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { useEffect } from "react";
import { motionDuration, motionEasing } from "@/lib/design-tokens";

// One-way latch shared across client navigations (module state survives them).
// The very first paint renders statically so it never delays initial-load LCP;
// only subsequent route changes get the entrance transition.
let hasNavigated = false;

/** Wraps each route so page-to-page navigations fade + lift in. Honours reduced
 *  motion via the app-level MotionConfig (movement is dropped, opacity remains). */
export default function Template({ children }: { children: ReactNode }) {
  const animateEntrance = hasNavigated;

  useEffect(() => {
    hasNavigated = true;
  }, []);

  if (!animateEntrance) {
    return <>{children}</>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: motionDuration.slow, ease: motionEasing.outExpo }}
    >
      {children}
    </motion.div>
  );
}
