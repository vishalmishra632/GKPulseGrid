import type { CSSProperties } from "react";

/** Standard visible focus ring for custom interactive elements (links, cards). */
export const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas";

/** Builds the inline style that recolours a subtree's accent (and optionally the
 *  second gradient stop) via CSS custom properties. */
export function accentVars(from: string, to?: string): CSSProperties {
  return { "--color-accent": from, ...(to ? { "--color-accent-2": to } : {}) } as CSSProperties;
}
