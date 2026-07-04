import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// Teach tailwind-merge about our custom design tokens so a className passed to a
// component that conflicts with its default (a different colour, text size,
// spacing, shadow, or animation) overrides it cleanly instead of leaving both
// classes on the element and letting source order decide.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      color: [
        "canvas",
        "surface",
        "surface-raised",
        "border",
        "foreground",
        "muted",
        "accent",
        "accent-2",
      ],
      text: ["body", "h1", "h2", "h3", "display", "hero"],
      spacing: ["gutter", "section"],
      shadow: ["glow-sm", "glow-md", "glow-lg", "glow-pulse"],
      animate: ["grid-pan", "node-pulse"],
    },
  },
});

/** Merges class names and resolves conflicting Tailwind utilities. */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
