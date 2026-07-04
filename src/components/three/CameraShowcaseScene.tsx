"use client";

import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";
import { CameraShowcaseModel } from "./CameraShowcaseModel";
import { ReleaseContextOnUnmount } from "./ReleaseContextOnUnmount";

// The camera itself stays a dark device in both themes (correct for a security
// product); the *lighting* adapts — moody cyan/violet rim on the dark canvas,
// bright neutral studio light on the light canvas — so it reads native to each.
const LIGHTING = {
  dark: {
    ambient: 0.5,
    directional: 1,
    key: "#22d3ee",
    fill: "#8b5cf6",
    shadowColor: "#05070d",
    shadowOpacity: 0.36,
  },
  light: {
    ambient: 0.95,
    directional: 1.25,
    key: "#ffffff",
    fill: "#dbeafe",
    shadowColor: "#5b6b86",
    shadowOpacity: 0.2,
  },
} as const;

/** The WebGL Canvas: DPR-clamped, paused off-screen via a frameloop toggle, soft
 *  studio lighting + contact shadow, transparent background (inherits the section
 *  behind it). Theme-aware lighting. */
export function CameraShowcaseScene({ index, onAdvance }: { index: number; onAdvance: () => void }) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);
  const { resolvedTheme } = useTheme();
  const light = resolvedTheme === "light" ? LIGHTING.light : LIGHTING.dark;

  useEffect(() => {
    const element = wrapperRef.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setActive(entry.isIntersecting);
      },
      { threshold: 0.1 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={wrapperRef} aria-hidden className="relative size-full">
      <Canvas
        dpr={[1, 1.5]}
        frameloop={active ? "always" : "never"}
        camera={{ position: [0, 0.4, 4], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ReleaseContextOnUnmount />
        <ambientLight intensity={light.ambient} />
        <directionalLight position={[3, 4, 5]} intensity={light.directional} />
        <CameraShowcaseModel index={index} onAdvance={onAdvance} />
        <ContactShadows
          position={[0, -1.05, 0]}
          opacity={light.shadowOpacity}
          scale={5.5}
          blur={2.8}
          far={2.2}
          resolution={256}
          color={light.shadowColor}
        />
        <Environment resolution={256}>
          <Lightformer intensity={2} color={light.key} position={[2, 2, 3]} scale={3} />
          <Lightformer intensity={1} color={light.fill} position={[-3, 1, 2]} scale={2} />
        </Environment>
      </Canvas>
    </div>
  );
}
