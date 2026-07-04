import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type TagProps = {
  children: ReactNode;
  icon?: LucideIcon;
  className?: string;
};

/** A compact labelled chip for categories and capabilities. */
export function Tag({ children, icon: Glyph, className }: TagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border border-border bg-surface/60 px-2 py-1 text-xs font-medium text-muted",
        className,
      )}
    >
      {Glyph ? <Glyph className="size-3.5 text-accent" aria-hidden /> : null}
      {children}
    </span>
  );
}
