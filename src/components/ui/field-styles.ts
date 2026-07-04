import type { AriaAttributes } from "react";

/** Shared styling for the text-entry controls (Input, Textarea, Select). */
export const controlBase =
  "w-full rounded-lg border border-border bg-surface text-sm text-foreground placeholder:text-muted " +
  "transition-[border-color,box-shadow] duration-[var(--duration-fast)] " +
  "focus-visible:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent " +
  "disabled:cursor-not-allowed disabled:opacity-50";

export const controlInvalid =
  "border-danger focus-visible:border-danger focus-visible:ring-danger/50";

/** Resolves the invalid state from an explicit prop or an aria-invalid value,
 *  counting ARIA's grammar/spelling states as invalid too. */
export function resolveInvalid(
  invalid: boolean | undefined,
  ariaInvalid: AriaAttributes["aria-invalid"],
): boolean {
  return (
    invalid ??
    (ariaInvalid === true ||
      ariaInvalid === "true" ||
      ariaInvalid === "grammar" ||
      ariaInvalid === "spelling")
  );
}
