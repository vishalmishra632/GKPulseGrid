import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
};

/** GKPulseGrid text lockup with a pulsing signal node. */
export function Logo({ className }: LogoProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 font-display text-lg font-semibold tracking-tight",
        className,
      )}
    >
      <span className="relative flex size-2.5 items-center justify-center" aria-hidden>
        <span className="absolute size-2.5 rounded-full bg-accent/50 motion-safe:animate-node-pulse" />
        <span className="relative size-1.5 rounded-full bg-accent shadow-glow-sm" />
      </span>
      <span className="text-foreground">
        GKPulse
        <span className="bg-[image:var(--gradient-signal)] bg-clip-text text-transparent">
          Grid
        </span>
      </span>
    </span>
  );
}
