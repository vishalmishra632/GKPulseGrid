# 3D Camera Showcase — Analysis & Porting Plan

Source: `D:\My projects\soo-solutions` (my own project). We reuse **only the 3D
camera animation + technique** — re-skinned to GKPulseGrid's cyan→violet "network
grid" identity and made theme-aware. No layout, colours, branding, or copy from
soo-solutions are imported.

## What the source hero is (findings)

- **100% procedural geometry** — `cylinderGeometry`, `sphereGeometry`,
  `torusGeometry`, `boxGeometry`, and drei `RoundedBox`. **No GLTF/GLB/HDR/texture
  assets exist** (`public/models` is empty). Nothing binary to copy, no asset
  paths to fix.
- **No GSAP.** All hero animation is delta-time `useFrame` (R3F). GSAP is only in
  unrelated lower-page scenes. So the camera needs **no GSAP**.
- **Five camera types** (bullet · dome · turret · ptz · video-doorbell) that
  **morph on click** with a shutter-flash (emissive pulse), plus auto-rotate,
  pointer-parallax, and idle float (drei `Float`).
- **Lighting is procedural** — drei `Environment` + `Lightformer` (soft studio) +
  `ambientLight`/`directionalLight` + `ContactShadows`. No `.hdr`. The source used
  `@react-three/postprocessing` Bloom; we **drop Bloom** and rely on emissive
  (`toneMapped:false`, high `emissiveIntensity`) to stay light on deps + keep the
  Lighthouse-100 budget.
- **Perf/responsive already solved:** `next/dynamic({ssr:false})`, `dpr=[1,1.5]`,
  `IntersectionObserver` → `frameloop "always"|"never"`, `gl.forceContextLoss()`
  on unmount, mobile static fallback, reduced-motion swap-out.

## Colours to re-skin (source is light-mode electric-blue)

All material colours are module constants (`BODY/DARK/LENS/GLASS/ACCENT/TRIM`).
For GKPulseGrid they become **theme-aware palettes** driven by `next-themes`
`resolvedTheme`:
- `ACCENT` #3b82f6/#2563eb → **cyan `#22d3ee`** emissive **violet `#8b5cf6`** (the
  signature pulse ring).
- `BODY`/`DARK`/`GLASS` → deep charcoal-navy in dark; lighter cool-grey in light.
- Lighting: lower ambient/directional + retint `Lightformer`/`ContactShadows` per
  theme so it reads premium on both the near-black dark canvas and the off-white
  light canvas. Canvas `alpha:true` keeps the background transparent (inherits the
  section behind it).

## Port target

- New self-contained module under `src/components/three/` — `CameraShowcase3D`
  (Canvas + lighting), `CameraShowcaseModel` (interaction/morph), and the
  procedural builders — all re-skinned to design tokens and theme-aware.
- **Placement:** the **Security & Surveillance** service-page hero (where it lands
  hardest), swapping the static SVG visual for the interactive scene. Optional
  homepage security accent later.
- **Fallback:** lazy wrapper with a lightweight branded placeholder; static/SVG on
  mobile + reduced motion. 60fps, offscreen-paused, no jank.

## Deps

Re-added `@react-three/drei` (removed in Phase 7); `three` + `@react-three/fiber`
already present. **No** `@react-three/postprocessing`, **no** GSAP.
