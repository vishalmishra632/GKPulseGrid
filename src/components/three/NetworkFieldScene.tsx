"use client";

import { Canvas } from "@react-three/fiber";
import { NodeField } from "./NodeField";

type NetworkFieldSceneProps = {
  /** Pauses the render loop when the hero is scrolled out of view or the tab is hidden. */
  active: boolean;
};

/** The WebGL Canvas for the hero node field. Kept lightweight — no MSAA (the
 *  additive glow hides aliasing), capped dpr, no lights, no post-processing —
 *  and paused when inactive. */
export function NetworkFieldScene({ active }: NetworkFieldSceneProps) {
  return (
    <Canvas
      camera={{ position: [0, 0, 15], fov: 55 }}
      dpr={[1, 1.5]}
      gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
      frameloop={active ? "always" : "never"}
    >
      <NodeField />
    </Canvas>
  );
}
