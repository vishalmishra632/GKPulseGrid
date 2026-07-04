import { RoundedBox } from "@react-three/drei";
import type { ReactNode } from "react";

// GKPulseGrid re-skin: a dark charcoal-navy security camera (reads as a real
// device on either page canvas) with the signature cyan "pulse" ring. Adapted
// from my soo-solutions procedural camera; only the materials are re-branded.
// Materials are spread per-mesh so R3F disposes them on swap (no leaks).
const BODY = { color: "#1b2436", roughness: 0.42, metalness: 0.6 };
const DARK = { color: "#0d1420", roughness: 0.5, metalness: 0.5 };
const LENS = { color: "#05080f", roughness: 0.06, metalness: 0.95 };
const GLASS = {
  color: "#0a1120",
  roughness: 0.06,
  metalness: 0.9,
  emissive: "#0e7490",
  emissiveIntensity: 0.35,
  toneMapped: false,
};
const ACCENT = { color: "#22d3ee", emissive: "#22d3ee", emissiveIntensity: 1.9, toneMapped: false };
const TRIM = { color: "#7c8db0", roughness: 0.5, metalness: 0.35 };

// userData on emissive parts so the swap "shutter flash" can find them and pulse.
const accentFlash = { flash: true, baseEmissive: 1.9 } as const;
const glassFlash = { flash: true, baseEmissive: 0.35 } as const;

export type CameraSlug = "bullet" | "dome" | "turret" | "ptz" | "video-doorbell";

export const CAMERA_SLUGS: CameraSlug[] = ["bullet", "dome", "turret", "ptz", "video-doorbell"];

/** Friendly labels for the accessible controls. */
export const CAMERA_LABELS: Record<CameraSlug, string> = {
  bullet: "Bullet camera",
  dome: "Dome camera",
  turret: "Turret camera",
  ptz: "PTZ camera",
  "video-doorbell": "Video doorbell",
};

function Bullet() {
  return (
    <group>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -0.08]} castShadow>
        <cylinderGeometry args={[0.4, 0.4, 1.4, 48]} />
        <meshStandardMaterial {...BODY} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.45]}>
        <cylinderGeometry args={[0.44, 0.44, 0.16, 48]} />
        <meshStandardMaterial {...DARK} />
      </mesh>
      <mesh position={[0, 0, 0.6]}>
        <sphereGeometry args={[0.34, 48, 48]} />
        <meshStandardMaterial {...LENS} />
      </mesh>
      <mesh position={[0, 0, 0.58]} userData={accentFlash}>
        <torusGeometry args={[0.4, 0.045, 16, 64]} />
        <meshStandardMaterial {...ACCENT} />
      </mesh>
      <mesh position={[0, -0.55, -0.28]}>
        <cylinderGeometry args={[0.06, 0.06, 0.55, 24]} />
        <meshStandardMaterial {...DARK} />
      </mesh>
      <mesh position={[0, -0.82, -0.28]}>
        <cylinderGeometry args={[0.22, 0.24, 0.08, 32]} />
        <meshStandardMaterial {...DARK} />
      </mesh>
    </group>
  );
}

function Dome() {
  return (
    <group position={[0, -0.05, 0]}>
      <mesh position={[0, 0.4, 0]}>
        <cylinderGeometry args={[0.5, 0.5, 0.12, 48]} />
        <meshStandardMaterial {...BODY} />
      </mesh>
      <mesh position={[0, 0.33, 0]} rotation={[Math.PI / 2, 0, 0]} userData={accentFlash}>
        <torusGeometry args={[0.5, 0.035, 16, 64]} />
        <meshStandardMaterial {...ACCENT} />
      </mesh>
      <mesh position={[0, 0.34, 0]} rotation={[Math.PI, 0, 0]} userData={glassFlash}>
        <sphereGeometry args={[0.52, 48, 48, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial {...GLASS} transparent opacity={0.92} />
      </mesh>
      <mesh position={[0, 0.12, 0]}>
        <sphereGeometry args={[0.2, 40, 40]} />
        <meshStandardMaterial {...LENS} />
      </mesh>
    </group>
  );
}

function Turret() {
  return (
    <group position={[0, -0.02, 0]}>
      <mesh position={[0, -0.34, 0]}>
        <cylinderGeometry args={[0.5, 0.52, 0.16, 48]} />
        <meshStandardMaterial {...BODY} />
      </mesh>
      <mesh position={[0, -0.26, 0]}>
        <sphereGeometry args={[0.48, 48, 48, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial {...DARK} />
      </mesh>
      <mesh position={[0, 0.05, 0]}>
        <sphereGeometry args={[0.44, 56, 56]} />
        <meshStandardMaterial {...BODY} />
      </mesh>
      <group position={[0, 0.12, 0.16]} rotation={[-0.5, 0, 0]}>
        <mesh position={[0, 0, 0.2]}>
          <cylinderGeometry args={[0.28, 0.28, 0.08, 48]} />
          <meshStandardMaterial {...LENS} />
        </mesh>
        <mesh position={[0, 0, 0.22]} userData={accentFlash}>
          <torusGeometry args={[0.29, 0.03, 16, 64]} />
          <meshStandardMaterial {...ACCENT} />
        </mesh>
      </group>
    </group>
  );
}

function Ptz() {
  return (
    <group position={[0, -0.12, 0]}>
      <mesh position={[0, 0.62, 0]}>
        <cylinderGeometry args={[0.55, 0.55, 0.08, 48]} />
        <meshStandardMaterial {...BODY} />
      </mesh>
      <mesh position={[0, 0.44, 0]}>
        <cylinderGeometry args={[0.42, 0.46, 0.32, 48]} />
        <meshStandardMaterial {...DARK} />
      </mesh>
      <mesh position={[0, 0.28, 0]} rotation={[Math.PI / 2, 0, 0]} userData={accentFlash}>
        <torusGeometry args={[0.58, 0.045, 16, 64]} />
        <meshStandardMaterial {...ACCENT} />
      </mesh>
      <mesh position={[0, 0.28, 0]} rotation={[Math.PI, 0, 0]} userData={glassFlash}>
        <sphereGeometry args={[0.6, 56, 56, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial {...GLASS} transparent opacity={0.9} />
      </mesh>
      <group position={[0, 0.16, 0.3]} rotation={[0.5, 0, 0]}>
        <mesh>
          <cylinderGeometry args={[0.2, 0.22, 0.4, 40]} />
          <meshStandardMaterial {...DARK} />
        </mesh>
        <mesh position={[0, -0.22, 0]}>
          <sphereGeometry args={[0.19, 40, 40]} />
          <meshStandardMaterial {...LENS} />
        </mesh>
      </group>
    </group>
  );
}

function Doorbell() {
  return (
    <group scale={1.22}>
      <RoundedBox args={[0.58, 1.14, 0.22]} radius={0.18} smoothness={6}>
        <meshStandardMaterial {...BODY} />
      </RoundedBox>
      <RoundedBox args={[0.42, 0.96, 0.05]} radius={0.14} smoothness={5} position={[0, 0, 0.11]}>
        <meshStandardMaterial {...DARK} />
      </RoundedBox>
      <mesh position={[0, 0.34, 0.16]}>
        <sphereGeometry args={[0.15, 44, 44]} />
        <meshStandardMaterial {...LENS} />
      </mesh>
      <mesh position={[0, 0.34, 0.17]} userData={accentFlash}>
        <torusGeometry args={[0.17, 0.022, 16, 56]} />
        <meshStandardMaterial {...ACCENT} />
      </mesh>
      {[-0.05, 0, 0.05].map((y) => (
        <mesh key={y} position={[0, y, 0.15]}>
          <boxGeometry args={[0.22, 0.014, 0.02]} />
          <meshStandardMaterial {...TRIM} />
        </mesh>
      ))}
      <mesh position={[0, -0.32, 0.15]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.13, 0.13, 0.06, 40]} />
        <meshStandardMaterial {...DARK} />
      </mesh>
      <mesh position={[0, -0.32, 0.18]} userData={accentFlash}>
        <torusGeometry args={[0.16, 0.028, 16, 56]} />
        <meshStandardMaterial {...ACCENT} />
      </mesh>
    </group>
  );
}

const BUILDERS: Record<CameraSlug, () => ReactNode> = {
  bullet: Bullet,
  dome: Dome,
  turret: Turret,
  ptz: Ptz,
  "video-doorbell": Doorbell,
};

/** Returns the primitive model for a camera slug (one model mounted at a time). */
export function buildCamera(slug: CameraSlug): ReactNode {
  const Model = BUILDERS[slug];
  return <Model />;
}
