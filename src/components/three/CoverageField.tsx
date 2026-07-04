"use client";

import { useReducedMotion } from "motion/react";
import dynamic from "next/dynamic";
import type { ReactNode } from "react";
import { coverageNodes } from "@/lib/coverage-field";
import { useMediaQuery } from "@/lib/hooks/useMediaQuery";
import { useMounted } from "@/lib/hooks/useMounted";
import { cn } from "@/lib/utils";

// ssr:false must live in a client component (App Router). The WebGL bundle stays
// out of the server render and the first-load bundle — it loads when this mounts.
const CoverageFieldScene = dynamic(
  () => import("./CoverageFieldScene").then((mod) => mod.CoverageFieldScene),
  { ssr: false },
);

type CoverageFieldProps = {
  /** Static SVG map shown on mobile / reduced motion / before mount. */
  fallback: ReactNode;
  className?: string;
};

/** Interactive 3D coverage field: lazy-loaded, desktop + motion only. Serves the
 *  static SVG map otherwise, and overlays crisp DOM province labels (no 3D-text
 *  cost) positioned by the same fractions the scene uses, so they stay aligned. */
export function CoverageField({ fallback, className }: CoverageFieldProps) {
  const mounted = useMounted();
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const prefersReducedMotion = useReducedMotion();
  const live = mounted && isDesktop && !prefersReducedMotion;

  if (!live) {
    return <div className={cn("size-full", className)}>{fallback}</div>;
  }

  return (
    <div className={cn("relative size-full", className)}>
      <CoverageFieldScene />
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {coverageNodes.map((node) => (
          <span
            key={node.label}
            className="absolute -translate-x-1/2 -translate-y-[220%] text-[11px] font-semibold tracking-wide text-muted [text-shadow:0_1px_6px_var(--color-canvas)]"
            style={{ left: `${node.fx * 100}%`, top: `${node.fy * 100}%` }}
          >
            {node.label}
          </span>
        ))}
      </div>
    </div>
  );
}
