# Three (3D)

React Three Fiber scenes for the network-node field and other 3D motifs.
Everything here is client-only and lazy-loaded: a `'use client'` wrapper renders
the `<Canvas>` through `next/dynamic(() => import(...), { ssr: false })`, with a
`prefers-reduced-motion` / low-power fallback. This keeps Three.js out of the
initial bundle until a route actually needs it.
