import { cn } from "@/lib/utils";

type GridBackgroundProps = {
  className?: string;
  /** Slowly pan the grid (one cell, seamless). Off = static grid. */
  animated?: boolean;
  /** Fade the grid out toward the edges with a radial mask. */
  fade?: boolean;
};

/** The signature PulseGrid backdrop: a faint token-driven grid that drifts
 *  slowly and fades at the edges. Decorative — sits behind content. */
export function GridBackground({ className, animated = true, fade = true }: GridBackgroundProps) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        fade &&
          "[-webkit-mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_88%)] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_88%)]",
        className,
      )}
    >
      <div
        className={cn("pulse-grid absolute -inset-24", animated && "motion-safe:animate-grid-pan")}
      />
    </div>
  );
}
