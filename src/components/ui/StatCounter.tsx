"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

// Explicit locale so the thousands separator is identical on server and client
// (a default-locale difference would hydrate-mismatch once a stat reaches 1000).
function formatStat(input: number, decimals: number): string {
  return decimals > 0 ? input.toFixed(decimals) : Math.round(input).toLocaleString("en-CA");
}

type StatCounterProps = {
  value: number;
  label: string;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  className?: string;
};

/** A stat whose final value is always in the DOM (SSR / no-JS correct) and which
 *  counts up from zero as a progressive enhancement when scrolled into view. */
export function StatCounter({
  value,
  label,
  prefix = "",
  suffix = "",
  decimals = 0,
  className,
}: StatCounterProps) {
  const numberRef = useRef<HTMLSpanElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef, { once: true, amount: 0.5 });
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const node = numberRef.current;
    if (!node || !inView || prefersReducedMotion) {
      return;
    }
    const controls = animate(0, value, {
      duration: 1.4,
      ease: "easeOut",
      onUpdate: (input) => {
        node.textContent = formatStat(input, decimals);
      },
    });
    return () => {
      controls.stop();
      node.textContent = formatStat(value, decimals);
    };
  }, [inView, value, decimals, prefersReducedMotion]);

  return (
    <div ref={rootRef} className={className}>
      <div className="font-display text-h1 font-semibold tabular-nums text-foreground">
        {prefix}
        <span ref={numberRef}>{formatStat(value, decimals)}</span>
        {suffix}
      </div>
      <span className="mt-1 block text-sm text-muted">{label}</span>
    </div>
  );
}
