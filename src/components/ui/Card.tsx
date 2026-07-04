import { createElement, type ElementType, type ReactNode } from "react";
import { cn } from "@/lib/utils";

const transitionTokens =
  "transition-[transform,border-color,box-shadow] duration-[var(--duration-base)] ease-[var(--ease-out-expo)]";

/** Shared surface + hover treatments, so linked cards elsewhere match the primitives. */
export const cardSurface = "rounded-xl border border-border bg-surface p-6";
export const cardHoverLift = `${transitionTokens} hover:-translate-y-1 hover:border-foreground/15 hover:shadow-lg active:translate-y-0 active:scale-[0.99]`;
export const cardHoverGlow = `${transitionTokens} hover:-translate-y-1 hover:border-accent/30 hover:shadow-glow-md active:translate-y-0 active:scale-[0.99]`;

type CardProps = {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  /** Adds a hover lift + emphasis for clickable cards. */
  interactive?: boolean;
};

/** Solid surface panel with a hairline border. */
export function Card({ children, className, as = "div", interactive = false }: CardProps) {
  return createElement(
    as,
    { className: cn(cardSurface, interactive && cardHoverLift, className) },
    children,
  );
}

/** Frosted-glass panel — translucent, blurred, with a soft top-left sheen and an
 *  accent glow on hover. Reads best layered over the grid background. */
export function GlassCard({ children, className, as = "div", interactive = false }: CardProps) {
  return createElement(
    as,
    {
      className: cn(
        "relative overflow-hidden rounded-xl border border-hairline bg-surface/50 p-6 backdrop-blur-xl",
        "before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:bg-[image:linear-gradient(to_bottom_right,rgba(255,255,255,0.06),transparent_45%)]",
        interactive && cardHoverGlow,
        className,
      ),
    },
    children,
  );
}
