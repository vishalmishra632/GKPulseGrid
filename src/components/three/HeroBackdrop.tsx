"use client";

import dynamic from "next/dynamic";
import { useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { GridBackground } from "@/components/ui/GridBackground";
import { NetworkNodes } from "@/components/ui/NetworkNodes";
import { useMediaQuery } from "@/lib/hooks/useMediaQuery";
import { useMounted } from "@/lib/hooks/useMounted";

// ssr:false must live inside a client component (App Router rule). The 3D scene
// is only ever loaded on capable, motion-friendly viewports.
const NetworkFieldScene = dynamic(
  () => import("@/components/three/NetworkFieldScene").then((mod) => mod.NetworkFieldScene),
  { ssr: false },
);

/** Hero background: the animated grid plus either the 3D node field (desktop,
 *  motion allowed) or the lightweight 2D node motif (mobile / reduced motion).
 *  Renders only the grid until mounted so there's no 2D→3D swap on first paint. */
type IdleWindow = Window & {
  requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
  cancelIdleCallback?: (handle: number) => void;
};

export function HeroBackdrop() {
  const container = useRef<HTMLDivElement>(null);
  const mounted = useMounted();
  const [pageVisible, setPageVisible] = useState(true);
  const [idle, setIdle] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const inView = useInView(container, { amount: 0.05 });

  useEffect(() => {
    const onVisibilityChange = () => setPageVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => document.removeEventListener("visibilitychange", onVisibilityChange);
  }, []);

  // Defer loading the WebGL bundle until the browser is idle, so the heavy
  // three.js parse/init never competes with first paint or hydration.
  useEffect(() => {
    const idleWindow = window as IdleWindow;
    if (idleWindow.requestIdleCallback) {
      const handle = idleWindow.requestIdleCallback(() => setIdle(true), { timeout: 2000 });
      return () => idleWindow.cancelIdleCallback?.(handle);
    }
    const timer = window.setTimeout(() => setIdle(true), 1000);
    return () => window.clearTimeout(timer);
  }, []);

  const enable3D = mounted && idle && isDesktop && !prefersReducedMotion;

  return (
    <div ref={container} aria-hidden className="absolute inset-0 overflow-hidden">
      <GridBackground />
      {enable3D ? (
        <NetworkFieldScene active={inView && pageVisible} />
      ) : mounted ? (
        <NetworkNodes className="opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      ) : null}
    </div>
  );
}
