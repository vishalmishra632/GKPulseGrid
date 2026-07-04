/** Shared styling for header nav triggers and links. */
export const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas";

export const navLink = `inline-flex items-center gap-1 rounded-full px-3 py-2 text-sm text-muted transition-[color,background-color] duration-[var(--duration-base)] hover:bg-surface hover:text-foreground ${focusRing}`;
