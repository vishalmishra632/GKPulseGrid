import { createElement, type ElementType, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Container } from "./Container";

type SectionProps = {
  children: ReactNode;
  className?: string;
  id?: string;
  as?: ElementType;
  /** Wrap children in a Container. On by default; turn off for full-bleed sections. */
  contained?: boolean;
  containerSize?: "narrow" | "default" | "wide";
};

/** A page section with consistent vertical rhythm; self-contains by default. */
export function Section({
  children,
  className,
  id,
  as = "section",
  contained = true,
  containerSize = "default",
}: SectionProps) {
  return createElement(
    as,
    { id, className: cn("py-section", className) },
    contained ? <Container size={containerSize}>{children}</Container> : children,
  );
}
