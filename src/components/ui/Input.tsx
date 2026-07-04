import type { ComponentPropsWithRef } from "react";
import { cn } from "@/lib/utils";
import { controlBase, controlInvalid, resolveInvalid } from "./field-styles";

type InputProps = ComponentPropsWithRef<"input"> & { invalid?: boolean };

/** Single-line text input. Pass `invalid` (or `aria-invalid`) for the error look. */
export function Input({ className, invalid, "aria-invalid": ariaInvalid, ...props }: InputProps) {
  const isInvalid = resolveInvalid(invalid, ariaInvalid);
  return (
    <input
      {...props}
      aria-invalid={isInvalid || undefined}
      className={cn(controlBase, "h-11 px-4", isInvalid && controlInvalid, className)}
    />
  );
}
