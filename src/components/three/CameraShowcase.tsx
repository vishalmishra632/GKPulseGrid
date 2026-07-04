"use client";

import { useReducedMotion } from "motion/react";
import dynamic from "next/dynamic";
import { useCallback, useRef, useState, type ReactNode } from "react";
import { useMediaQuery } from "@/lib/hooks/useMediaQuery";
import { useMounted } from "@/lib/hooks/useMounted";
import { cn } from "@/lib/utils";
import { CAMERA_LABELS, CAMERA_SLUGS } from "./camera-builders";
import { focusRing } from "@/components/layout/nav-styles";

// ssr:false must live in a client component (App Router). The WebGL bundle never
// touches the server or the first-load bundle — it loads when this mounts.
const CameraShowcaseScene = dynamic(
  () => import("./CameraShowcaseScene").then((mod) => mod.CameraShowcaseScene),
  { ssr: false },
);

const SWAP_LOCK_MS = 700;

type CameraShowcaseProps = {
  /** Static visual shown on mobile / reduced motion / before mount. */
  fallback: ReactNode;
  className?: string;
};

/** Interactive 3D camera hero: lazy-loaded, desktop + motion only, with an
 *  accessible dot control so it never depends on clicking the 3D model. Serves
 *  the static fallback on mobile and under reduced motion. */
export function CameraShowcase({ fallback, className }: CameraShowcaseProps) {
  const mounted = useMounted();
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const prefersReducedMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const locked = useRef(false);

  const advance = useCallback((next?: number) => {
    if (locked.current) return;
    locked.current = true;
    setIndex((prev) => (typeof next === "number" ? next : (prev + 1) % CAMERA_SLUGS.length));
    window.setTimeout(() => {
      locked.current = false;
    }, SWAP_LOCK_MS);
  }, []);

  const live = mounted && isDesktop && !prefersReducedMotion;

  if (!live) {
    return <div className={cn("size-full", className)}>{fallback}</div>;
  }

  const activeSlug = CAMERA_SLUGS[index];

  return (
    <div className={cn("relative size-full", className)}>
      <CameraShowcaseScene index={index} onAdvance={() => advance()} />
      <div className="pointer-events-none absolute inset-x-0 bottom-4 flex flex-col items-center gap-2">
        <p className="text-xs font-medium text-muted" aria-live="polite">
          {CAMERA_LABELS[activeSlug]}
          <span className="text-muted/70"> — tap to explore</span>
        </p>
        <div
          className="pointer-events-auto flex items-center gap-2"
          role="group"
          aria-label="Choose a camera type"
        >
          {CAMERA_SLUGS.map((slug, i) => (
            <button
              key={slug}
              type="button"
              onClick={() => advance(i)}
              aria-label={CAMERA_LABELS[slug]}
              aria-current={i === index}
              className={cn(
                "size-2.5 rounded-full transition-[background-color,transform,box-shadow] duration-[var(--duration-base)]",
                focusRing,
                i === index ? "scale-125 bg-accent shadow-glow-sm" : "bg-muted/40 hover:bg-muted",
              )}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
