import { cn } from "@/lib/utils";

type GlowDividerProps = {
  className?: string;
};

/** A hairline rule that fades from the edges with a glowing accent core. */
export function GlowDivider({ className }: GlowDividerProps) {
  return (
    <div
      aria-hidden
      className={cn(
        "relative h-px w-full bg-[image:linear-gradient(to_right,transparent,var(--color-border),transparent)]",
        className,
      )}
    >
      <span className="absolute inset-x-0 top-0 mx-auto h-px w-1/3 bg-[image:linear-gradient(to_right,transparent,var(--color-accent),transparent)] shadow-glow-sm" />
    </div>
  );
}
