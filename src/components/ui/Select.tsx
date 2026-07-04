import { ChevronDown } from "lucide-react";
import type { ComponentPropsWithRef } from "react";
import { cn } from "@/lib/utils";
import { controlBase, controlInvalid, resolveInvalid } from "./field-styles";

type SelectProps = ComponentPropsWithRef<"select"> & { invalid?: boolean };

/** Native select styled to match the field system, with a custom chevron. */
export function Select({
  className,
  invalid,
  "aria-invalid": ariaInvalid,
  children,
  ...props
}: SelectProps) {
  const isInvalid = resolveInvalid(invalid, ariaInvalid);
  return (
    <div className="relative">
      <select
        {...props}
        aria-invalid={isInvalid || undefined}
        className={cn(
          controlBase,
          "h-11 appearance-none pl-4 pr-10",
          isInvalid && controlInvalid,
          className,
        )}
      >
        {children}
      </select>
      <ChevronDown
        className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted"
        aria-hidden
      />
    </div>
  );
}
