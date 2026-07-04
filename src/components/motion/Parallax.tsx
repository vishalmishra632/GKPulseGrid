"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";

type ParallaxProps = {
  children: ReactNode;
  className?: string;
  /** Total vertical travel in px across the element's scroll range. */
  offset?: number;
};

/** Drifts its content vertically as the page scrolls, for gentle depth.
 *  Falls back to no movement when the user prefers reduced motion. */
export function Parallax({ children, className, offset = 60 }: ParallaxProps) {
  const container = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start end", "end start"],
  });
  const translateY = useTransform(scrollYProgress, [0, 1], [offset, -offset]);

  return (
    <div ref={container} className={className}>
      <motion.div style={{ y: prefersReducedMotion ? 0 : translateY }}>
        {children}
      </motion.div>
    </div>
  );
}
