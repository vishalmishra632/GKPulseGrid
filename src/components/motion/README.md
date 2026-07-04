# Motion

Reusable animation wrappers built on Motion (`motion/react`) and GSAP. This is
where the reduced-motion-aware `MotionProvider` and the reveal/stagger helpers
live, so sections animate consistently and always honour
`prefers-reduced-motion`. Duration and easing values come from the motion design
tokens (`src/lib/design-tokens.ts`), never hard-coded.
