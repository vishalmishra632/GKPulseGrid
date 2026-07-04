import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const iconSizes = {
  xs: "size-3.5",
  sm: "size-4",
  md: "size-5",
  lg: "size-6",
  xl: "size-8",
} as const;

type IconProps = {
  icon: LucideIcon;
  size?: keyof typeof iconSizes;
  className?: string;
  /** Accessible name. Leave unset for purely decorative icons (hidden from AT). */
  label?: string;
};

/** Renders a lucide icon at a token size with a consistent stroke weight. */
export function Icon({ icon: Glyph, size = "md", className, label }: IconProps) {
  return (
    <Glyph
      strokeWidth={1.75}
      aria-hidden={label ? undefined : true}
      aria-label={label}
      role={label ? "img" : undefined}
      className={cn(iconSizes[size], className)}
    />
  );
}
