import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const containerWidths = {
  narrow: "max-w-3xl",
  default: "max-w-6xl",
  wide: "max-w-7xl",
} as const;

type ContainerProps = {
  children: ReactNode;
  className?: string;
  size?: keyof typeof containerWidths;
};

/** Centered, max-width page container that holds content off the screen edges. */
export function Container({ children, className, size = "default" }: ContainerProps) {
  return (
    <div className={cn("mx-auto w-full px-gutter", containerWidths[size], className)}>
      {children}
    </div>
  );
}
