"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

const NODE_COUNT = 80;
const SPREAD = 12;
const MAX_LINK_DISTANCE = 4.4;
const MAX_FORWARD_LINKS = 3;
const SIGNAL_COUNT = 14;

/** Small deterministic PRNG so the field is identical every run (no flicker,
 *  no hydration surprises). */
function createSeededRandom(seed: number): () => number {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A soft radial sprite so each node reads as a glowing dot, not a hard square.
 *  Returns null if a 2D context is unavailable — the points then fall back to
 *  the default square rendering rather than turning invisible. */
function createGlowTexture(): THREE.Texture | null {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext("2d");
  if (!context) {
    return null;
  }
  const gradient = context.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  gradient.addColorStop(0, "rgba(255,255,255,1)");
  gradient.addColorStop(0.25, "rgba(255,255,255,0.75)");
  gradient.addColorStop(1, "rgba(255,255,255,0)");
  context.fillStyle = gradient;
  context.fillRect(0, 0, size, size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

type Signal = { edge: number; t: number; speed: number };

/** The glowing network of nodes + links, with bright signals travelling the
 *  links so it reads as live traffic. Slowly rotates and leans toward the
 *  pointer. Rendered only inside the client-only Hero Canvas. */
export function NodeField() {
  const group = useRef<THREE.Group>(null);
  const signalAttr = useRef<THREE.BufferAttribute>(null);
  const signalState = useRef<Signal[] | null>(null);
  const glow = useMemo(() => createGlowTexture(), []);
  useEffect(() => () => glow?.dispose(), [glow]);

  const { nodePositions, nodeColors, linkPositions, edges } = useMemo(() => {
    const random = createSeededRandom(0x9e3779b9);
    const cyan = new THREE.Color("#22d3ee");
    const violet = new THREE.Color("#8b5cf6");
    const points: THREE.Vector3[] = [];
    const positions = new Float32Array(NODE_COUNT * 3);
    const colors = new Float32Array(NODE_COUNT * 3);

    for (let index = 0; index < NODE_COUNT; index += 1) {
      const x = (random() * 2 - 1) * SPREAD;
      const y = (random() * 2 - 1) * SPREAD * 0.6;
      const z = (random() * 2 - 1) * SPREAD * 0.7;
      points.push(new THREE.Vector3(x, y, z));
      positions[index * 3] = x;
      positions[index * 3 + 1] = y;
      positions[index * 3 + 2] = z;
      const tint = cyan.clone().lerp(violet, (x / SPREAD + 1) / 2);
      colors[index * 3] = tint.r;
      colors[index * 3 + 1] = tint.g;
      colors[index * 3 + 2] = tint.b;
    }

    const linkCoords: number[] = [];
    const linkPairs: [number, number][] = [];
    for (let i = 0; i < NODE_COUNT; i += 1) {
      let made = 0;
      for (let j = i + 1; j < NODE_COUNT && made < MAX_FORWARD_LINKS; j += 1) {
        if (points[i].distanceTo(points[j]) < MAX_LINK_DISTANCE) {
          linkCoords.push(points[i].x, points[i].y, points[i].z, points[j].x, points[j].y, points[j].z);
          linkPairs.push([i, j]);
          made += 1;
        }
      }
    }

    return {
      nodePositions: positions,
      nodeColors: colors,
      linkPositions: new Float32Array(linkCoords),
      edges: linkPairs,
    };
  }, []);

  const signalBuffer = useMemo(() => new Float32Array(SIGNAL_COUNT * 3), []);

  useFrame((state, delta) => {
    const node = group.current;
    if (node) {
      node.rotation.y += delta * 0.05;
      node.rotation.x = THREE.MathUtils.lerp(node.rotation.x, state.pointer.y * 0.15, 0.04);
      node.rotation.z = THREE.MathUtils.lerp(node.rotation.z, state.pointer.x * 0.05, 0.04);
    }

    const attribute = signalAttr.current;
    if (!attribute || edges.length === 0) {
      return;
    }
    if (signalState.current === null) {
      signalState.current = Array.from({ length: SIGNAL_COUNT }, (_, i) => ({
        edge: (i * 7) % edges.length,
        t: i / SIGNAL_COUNT,
        speed: 0.22 + (i % 5) * 0.05,
      }));
    }

    const signals = signalState.current;
    const array = attribute.array as Float32Array;
    for (let i = 0; i < SIGNAL_COUNT; i += 1) {
      const signal = signals[i];
      signal.t += delta * signal.speed;
      if (signal.t >= 1) {
        signal.t = 0;
        signal.edge = (signal.edge + 1) % edges.length;
      }
      const [a, b] = edges[signal.edge];
      array[i * 3] = nodePositions[a * 3] + (nodePositions[b * 3] - nodePositions[a * 3]) * signal.t;
      array[i * 3 + 1] =
        nodePositions[a * 3 + 1] + (nodePositions[b * 3 + 1] - nodePositions[a * 3 + 1]) * signal.t;
      array[i * 3 + 2] =
        nodePositions[a * 3 + 2] + (nodePositions[b * 3 + 2] - nodePositions[a * 3 + 2]) * signal.t;
    }
    attribute.needsUpdate = true;
  });

  return (
    <group ref={group}>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linkPositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial
          color="#38bdf8"
          transparent
          opacity={0.4}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </lineSegments>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[nodePositions, 3]} />
          <bufferAttribute attach="attributes-color" args={[nodeColors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          map={glow}
          size={0.55}
          vertexColors
          sizeAttenuation
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
      <points>
        <bufferGeometry>
          <bufferAttribute ref={signalAttr} attach="attributes-position" args={[signalBuffer, 3]} />
        </bufferGeometry>
        <pointsMaterial
          map={glow}
          color="#a5f3fc"
          size={0.42}
          sizeAttenuation
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}
