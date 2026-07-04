"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { motionDuration, motionEasing, motionStagger } from "@/lib/design-tokens";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Vertical travel distance in px before settling. */
  y?: number;
  delay?: number;
  once?: boolean;
  /** Fraction of the element that must be visible to trigger (0–1). */
  amount?: number;
};

/** Fades and slides its content up as it scrolls into view. */
export function Reveal({
  children,
  className,
  y = 24,
  delay = 0,
  once = true,
  amount = 0.3,
}: RevealProps) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount }}
      variants={{
        hidden: { opacity: 0, y },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: motionDuration.slow, ease: motionEasing.outExpo, delay },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

type RevealGroupProps = {
  children: ReactNode;
  className?: string;
  /** Delay between each child's entrance, in seconds. */
  stagger?: number;
  delay?: number;
  once?: boolean;
  amount?: number;
};

/** Wraps a set of `RevealItem`s and reveals them in a staggered sequence. */
export function RevealGroup({
  children,
  className,
  stagger = motionStagger.base,
  delay = 0,
  once = true,
  amount = 0.2,
}: RevealGroupProps) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: stagger, delayChildren: delay } },
      }}
    >
      {children}
    </motion.div>
  );
}

type RevealItemProps = {
  children: ReactNode;
  className?: string;
  y?: number;
};

/** A single item inside a `RevealGroup`; its timing is driven by the group. */
export function RevealItem({ children, className, y = 20 }: RevealItemProps) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: motionDuration.slow, ease: motionEasing.outExpo },
        },
      }}
    >
      {children}
    </motion.div>
  );
}
