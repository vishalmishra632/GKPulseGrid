import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type BadgeVariant = "default" | "accent" | "success" | "warning" | "danger" | "outline";

const badgeVariants: Record<BadgeVariant, string> = {
  default: "border border-border bg-surface-raised text-muted",
  accent: "border border-accent/20 bg-accent/10 text-accent",
  success: "border border-success/20 bg-success/10 text-success",
  warning: "border border-warning/20 bg-warning/10 text-warning",
  danger: "border border-danger/20 bg-danger/10 text-danger",
  outline: "border border-border text-foreground",
};

type BadgeProps = {
  children: ReactNode;
  variant?: BadgeVariant;
  /** Shows a leading status dot in the current colour. */
  dot?: boolean;
  className?: string;
};

/** Small status pill. */
export function Badge({ children, variant = "default", dot = false, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium",
        badgeVariants[variant],
        className,
      )}
    >
      {dot ? <span className="size-1.5 rounded-full bg-current" aria-hidden /> : null}
      {children}
    </span>
  );
}
