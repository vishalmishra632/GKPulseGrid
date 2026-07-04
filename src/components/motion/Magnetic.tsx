"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useRef, type MouseEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type MagneticProps = {
  children: ReactNode;
  className?: string;
  /** How far the element follows the cursor, 0–1 of the offset from centre. */
  strength?: number;
};

/** Wraps a key CTA so it drifts a few pixels toward the cursor, then springs
 *  back. Pointer-only by nature (mousemove never fires on touch) and fully inert
 *  when the user prefers reduced motion. */
export function Magnetic({ children, className, strength = 0.35 }: MagneticProps) {
  const wrapper = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const offsetX = useMotionValue(0);
  const offsetY = useMotionValue(0);
  const springX = useSpring(offsetX, { stiffness: 260, damping: 18, mass: 0.4 });
  const springY = useSpring(offsetY, { stiffness: 260, damping: 18, mass: 0.4 });

  function pullToward(event: MouseEvent<HTMLDivElement>) {
    if (prefersReducedMotion || !wrapper.current) {
      return;
    }
    const rect = wrapper.current.getBoundingClientRect();
    offsetX.set((event.clientX - (rect.left + rect.width / 2)) * strength);
    offsetY.set((event.clientY - (rect.top + rect.height / 2)) * strength);
  }

  function release() {
    offsetX.set(0);
    offsetY.set(0);
  }

  return (
    <motion.div
      ref={wrapper}
      onMouseMove={pullToward}
      onMouseLeave={release}
      style={{ x: springX, y: springY }}
      className={cn("inline-flex", className)}
    >
      {children}
    </motion.div>
  );
}
