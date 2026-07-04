import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { GradientText } from "./GradientText";

type SectionHeadingProps = {
  title: ReactNode;
  eyebrow?: string;
  subtitle?: ReactNode;
  /** Optional trailing fragment of the title rendered in the signal gradient. */
  titleAccent?: ReactNode;
  align?: "left" | "center";
  className?: string;
};

/** Eyebrow + title + subtitle block that opens a section. */
export function SectionHeading({
  title,
  eyebrow,
  subtitle,
  titleAccent,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      {eyebrow ? (
        <span className="inline-flex items-center gap-2 text-sm font-medium uppercase tracking-[0.2em] text-accent">
          <span className="h-px w-6 bg-accent" aria-hidden />
          {eyebrow}
        </span>
      ) : null}
      <h2 className="text-balance font-display text-h1 font-semibold text-foreground">
        {title}
        {titleAccent ? (
          <>
            {" "}
            <GradientText>{titleAccent}</GradientText>
          </>
        ) : null}
      </h2>
      {subtitle ? (
        <p className={cn("max-w-2xl text-body text-muted", align === "center" && "mx-auto")}>
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
