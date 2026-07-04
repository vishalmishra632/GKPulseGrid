"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useTheme } from "next-themes";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { coverageNodes } from "@/lib/coverage-field";
import { createGlowTexture } from "./glow-texture";
import { ReleaseContextOnUnmount } from "./ReleaseContextOnUnmount";

type Palette = {
  west: string;
  east: string;
  link: string;
  packet: string;
  ring: string;
  blending: THREE.Blending;
  linkOpacity: number;
  ringOpacity: number;
};

// Dark: additive glow reads as live signal on the deep canvas. Light: additive
// washes out on white, so use deeper accents + normal blending instead.
const palettes: Record<"dark" | "light", Palette> = {
  dark: {
    west: "#22d3ee",
    east: "#8b5cf6",
    link: "#38bdf8",
    packet: "#a5f3fc",
    ring: "#22d3ee",
    blending: THREE.AdditiveBlending,
    linkOpacity: 0.38,
    ringOpacity: 0.5,
  },
  light: {
    west: "#0e7490",
    east: "#6d28d9",
    link: "#0e7490",
    packet: "#0891b2",
    ring: "#0e7490",
    blending: THREE.NormalBlending,
    linkOpacity: 0.5,
    ringOpacity: 0.4,
  },
};

/** Places the six provinces on the z=0 plane using the viewport so each node lands
 *  at its exact screen fraction (the DOM label overlay reuses the same fractions),
 *  then animates a travelling packet + staggered coverage rings + breathing nodes. */
function CoverageField({ palette }: { palette: Palette }) {
  const viewport = useThree((state) => state.viewport);
  const glow = useMemo(() => createGlowTexture(), []);
  useEffect(() => () => glow?.dispose(), [glow]);

  const nodePositions = useMemo(
    () =>
      coverageNodes.map(
        (node) =>
          new THREE.Vector3((node.fx - 0.5) * viewport.width, (0.5 - node.fy) * viewport.height, 0),
      ),
    [viewport.width, viewport.height],
  );

  const nodeColors = useMemo(() => {
    const west = new THREE.Color(palette.west);
    const east = new THREE.Color(palette.east);
    return coverageNodes.map((node) => west.clone().lerp(east, node.fx));
  }, [palette]);

  const linkPositions = useMemo(() => {
    const coords: number[] = [];
    for (let index = 1; index < nodePositions.length; index += 1) {
      const from = nodePositions[index - 1];
      const to = nodePositions[index];
      coords.push(from.x, from.y, 0, to.x, to.y, 0);
    }
    return new Float32Array(coords);
  }, [nodePositions]);

  const dotSize = viewport.width * 0.05;
  const maxRingRadius = viewport.width * 0.16;

  const nodeSprites = useRef<(THREE.Sprite | null)[]>([]);
  const rings = useRef<(THREE.Mesh | null)[]>([]);
  const packet = useRef<THREE.Sprite>(null);

  useFrame((state) => {
    const time = state.clock.elapsedTime;

    nodeSprites.current.forEach((sprite, index) => {
      if (!sprite) return;
      const breathe = 0.85 + Math.sin(time * 1.6 + index) * 0.15;
      sprite.scale.set(dotSize * breathe, dotSize * breathe, 1);
    });

    rings.current.forEach((ring, index) => {
      if (!ring) return;
      const phase = (time * 0.28 + index / coverageNodes.length) % 1;
      const radius = 0.001 + phase * maxRingRadius;
      ring.scale.set(radius, radius, 1);
      const material = ring.material as THREE.MeshBasicMaterial;
      material.opacity = (1 - phase) * (1 - phase) * palette.ringOpacity;
    });

    const traveller = packet.current;
    if (traveller && nodePositions.length > 1) {
      const lastSegment = nodePositions.length - 1;
      const progress = THREE.MathUtils.pingpong(time * 0.55, lastSegment);
      const segment = Math.min(Math.floor(progress), lastSegment - 1);
      traveller.position.lerpVectors(
        nodePositions[segment],
        nodePositions[segment + 1],
        progress - segment,
      );
      const flare = 0.8 + Math.sin(time * 6) * 0.2;
      traveller.scale.set(dotSize * 0.7 * flare, dotSize * 0.7 * flare, 1);
    }
  });

  return (
    <group>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linkPositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial
          color={palette.link}
          transparent
          opacity={palette.linkOpacity}
          blending={palette.blending}
          depthWrite={false}
        />
      </lineSegments>

      {coverageNodes.map((node, index) => (
        <mesh
          key={`ring-${node.label}`}
          ref={(mesh) => {
            rings.current[index] = mesh;
          }}
          position={nodePositions[index]}
        >
          <ringGeometry args={[0.82, 1, 48]} />
          <meshBasicMaterial
            color={palette.ring}
            transparent
            opacity={0}
            blending={palette.blending}
            depthWrite={false}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}

      {coverageNodes.map((node, index) => (
        <sprite
          key={`node-${node.label}`}
          ref={(sprite) => {
            nodeSprites.current[index] = sprite;
          }}
          position={nodePositions[index]}
          scale={[dotSize, dotSize, 1]}
        >
          <spriteMaterial
            map={glow}
            color={nodeColors[index]}
            transparent
            depthWrite={false}
            blending={palette.blending}
          />
        </sprite>
      ))}

      <sprite ref={packet} scale={[dotSize * 0.7, dotSize * 0.7, 1]}>
        <spriteMaterial
          map={glow}
          color={palette.packet}
          transparent
          depthWrite={false}
          blending={palette.blending}
        />
      </sprite>
    </group>
  );
}

/** The WebGL Canvas for the coverage field: DPR-clamped, transparent (the grid +
 *  section show through), paused off-screen via a frameloop toggle, context freed
 *  on unmount, and re-tinted per theme. */
export function CoverageFieldScene() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);
  const { resolvedTheme } = useTheme();
  const palette = resolvedTheme === "light" ? palettes.light : palettes.dark;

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
    <div ref={wrapperRef} aria-hidden className="size-full">
      <Canvas
        dpr={[1, 1.5]}
        frameloop={active ? "always" : "never"}
        camera={{ position: [0, 0, 10], fov: 35 }}
        gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
      >
        <ReleaseContextOnUnmount />
        <CoverageField palette={palette} />
      </Canvas>
    </div>
  );
}
