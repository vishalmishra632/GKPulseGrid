/**
 * JavaScript mirror of the motion tokens in src/styles/tokens.css, for
 * animation runtimes (Motion, GSAP, R3F) that consume JS values rather than CSS
 * variables. CSS stays the source of truth for anything rendered as a style;
 * this exists only because JS can't read a custom property before paint. Keep
 * the two in step when either changes.
 */
type CubicBezier = [number, number, number, number];

/** Durations in seconds (Motion/GSAP expect seconds, not ms). */
export const motionDuration = {
  fast: 0.12,
  base: 0.2,
  slow: 0.36,
  slower: 0.6,
} as const;

/** Stagger steps in seconds, so every cascading reveal shares one rhythm:
 *  `tight` for dense strips, `base` for card grids, `loose` for hero copy. */
export const motionStagger = {
  tight: 0.05,
  base: 0.08,
  loose: 0.1,
} as const;

/** Easing curves as cubic-bezier control points, ready to pass to Motion. */
export const motionEasing: {
  outQuart: CubicBezier;
  outExpo: CubicBezier;
  spring: CubicBezier;
} = {
  outQuart: [0.25, 1, 0.5, 1],
  outExpo: [0.16, 1, 0.3, 1],
  spring: [0.34, 1.56, 0.64, 1],
};

export type MotionDuration = keyof typeof motionDuration;
export type MotionEasing = keyof typeof motionEasing;
