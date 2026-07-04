"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLenis } from "lenis/react";
import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

/** Scroll-driven connector for the Process timeline: on desktop with motion
 *  allowed, the hairline draws left→right and a "signal" pulse rides its leading
 *  edge as the section scrolls through. A thin client leaf that takes no step
 *  data, so the steps stay server-rendered. Under reduced motion or below lg it
 *  simply renders fully drawn (the track is hidden below lg anyway). */
export function ProcessConnector() {
  const track = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLSpanElement>(null);
  const pulse = useRef<HTMLSpanElement>(null);

  // Keep ScrollTrigger in step with Lenis' virtual scroll.
  useLenis(() => ScrollTrigger.update());

  useGSAP(
    () => {
      const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!isDesktop || prefersReducedMotion) {
        gsap.set(line.current, { scaleX: 1 });
        return;
      }

      gsap.set(line.current, { scaleX: 0, transformOrigin: "left center" });
      gsap.set(pulse.current, { autoAlpha: 0, x: 0 });

      gsap
        .timeline({
          scrollTrigger: {
            trigger: track.current?.parentElement,
            start: "top 78%",
            end: "top 32%",
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        })
        .to(pulse.current, { autoAlpha: 1, duration: 0.06 }, 0)
        .to(line.current, { scaleX: 1, ease: "none" }, 0)
        .to(pulse.current, { x: () => track.current?.offsetWidth ?? 0, ease: "none" }, 0)
        .to(pulse.current, { autoAlpha: 0, duration: 0.06 }, ">-0.06");
    },
    { scope: track },
  );

  return (
    <div
      ref={track}
      className="absolute left-[12.5%] right-[12.5%] top-6 hidden h-px lg:block"
      aria-hidden
    >
      <span
        ref={line}
        className="block h-px w-full origin-left bg-[image:linear-gradient(to_right,transparent,color-mix(in_oklab,var(--color-accent)_45%,transparent),transparent)]"
      />
      <span
        ref={pulse}
        className="absolute left-0 top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-glow-md"
      />
    </div>
  );
}
