import { createElement, type ElementType, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type GradientTextProps = {
  children: ReactNode;
  className?: string;
  as?: ElementType;
};

/** Paints text with the cyan→violet signal gradient via background-clip. */
export function GradientText({ children, className, as = "span" }: GradientTextProps) {
  return createElement(
    as,
    {
      className: cn(
        "bg-[image:var(--gradient-signal)] bg-clip-text text-transparent",
        className,
      ),
    },
    children,
  );
}
