import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type FieldControlProps = {
  id: string;
  "aria-describedby": string | undefined;
  "aria-invalid": true | undefined;
  required: boolean | undefined;
};

type FormFieldProps = {
  /** Unique field name; also wires the label `htmlFor` and the aria ids. */
  name: string;
  label: string;
  /** Receives the wiring (id + aria attributes) to spread onto the control. */
  children: (field: FieldControlProps) => ReactNode;
  helper?: string;
  error?: string;
  required?: boolean;
  className?: string;
};

/** Labels a form control and wires its helper/error text for screen readers.
 *  The render-prop hands the control its id and aria attributes. */
export function FormField({
  name,
  label,
  children,
  helper,
  error,
  required,
  className,
}: FormFieldProps) {
  const helperId = `${name}-helper`;
  const errorId = `${name}-error`;
  const describedBy = error ? errorId : helper ? helperId : undefined;

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={name} className="text-sm font-medium text-foreground">
        {label}
        {required ? (
          <span className="text-danger" aria-hidden>
            {" *"}
          </span>
        ) : null}
      </label>
      {children({
        id: name,
        "aria-describedby": describedBy,
        "aria-invalid": error ? true : undefined,
        required: required || undefined,
      })}
      {error ? (
        <p id={errorId} role="alert" className="text-xs text-danger">
          {error}
        </p>
      ) : helper ? (
        <p id={helperId} className="text-xs text-muted">
          {helper}
        </p>
      ) : null}
    </div>
  );
}
