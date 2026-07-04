import type { ComponentPropsWithRef } from "react";
import { cn } from "@/lib/utils";
import { controlBase, controlInvalid, resolveInvalid } from "./field-styles";

type TextareaProps = ComponentPropsWithRef<"textarea"> & { invalid?: boolean };

/** Multi-line text input. */
export function Textarea({
  className,
  invalid,
  "aria-invalid": ariaInvalid,
  ...props
}: TextareaProps) {
  const isInvalid = resolveInvalid(invalid, ariaInvalid);
  return (
    <textarea
      {...props}
      aria-invalid={isInvalid || undefined}
      className={cn(controlBase, "min-h-28 px-4 py-3", isInvalid && controlInvalid, className)}
    />
  );
}
