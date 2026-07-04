"use client";

import { ChevronDown } from "lucide-react";
import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export type AccordionItem = { title: string; content: ReactNode };

type AccordionProps = {
  items: AccordionItem[];
  className?: string;
};

const insetFocus =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent";

/** Accessible disclosure accordion (WAI-ARIA pattern): each header is a real
 *  button inside a heading, panels toggle independently, and Up/Down/Home/End
 *  move focus between headers. The panel stays mounted (so aria-controls always
 *  resolves), animates open via grid-rows, and is `inert` when closed so its
 *  content leaves the tab order and the a11y tree. Reduced motion is honoured by
 *  the global CSS transition-duration reset. */
export function Accordion({ items, className }: AccordionProps) {
  const [openSet, setOpenSet] = useState<ReadonlySet<number>>(() => new Set());
  const baseId = useId();
  const headers = useRef<(HTMLButtonElement | null)[]>([]);

  const toggle = (index: number) =>
    setOpenSet((previous) => {
      const next = new Set(previous);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });

  const handleKeyDown = (event: KeyboardEvent, index: number) => {
    const count = items.length;
    let target = -1;
    if (event.key === "ArrowDown") {
      target = (index + 1) % count;
    } else if (event.key === "ArrowUp") {
      target = (index - 1 + count) % count;
    } else if (event.key === "Home") {
      target = 0;
    } else if (event.key === "End") {
      target = count - 1;
    }
    if (target >= 0) {
      event.preventDefault();
      headers.current[target]?.focus();
    }
  };

  return (
    <div
      className={cn(
        "divide-y divide-border overflow-hidden rounded-xl border border-border bg-surface/40",
        className,
      )}
    >
      {items.map((item, index) => {
        const open = openSet.has(index);
        const headerId = `${baseId}-h${index}`;
        const panelId = `${baseId}-p${index}`;
        return (
          <div key={item.title}>
            <h3>
              <button
                ref={(element) => {
                  headers.current[index] = element;
                }}
                id={headerId}
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => toggle(index)}
                onKeyDown={(event) => handleKeyDown(event, index)}
                className={cn(
                  "flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-surface",
                  insetFocus,
                )}
              >
                <span className="font-display text-base font-medium text-foreground">
                  {item.title}
                </span>
                <ChevronDown
                  className={cn(
                    "size-5 shrink-0 text-muted transition-transform duration-[var(--duration-base)]",
                    open && "rotate-180 text-accent",
                  )}
                  aria-hidden
                />
              </button>
            </h3>
            <div
              id={panelId}
              inert={!open || undefined}
              className={cn(
                "grid transition-[grid-template-rows] duration-[var(--duration-base)] ease-[var(--ease-out-expo)]",
                open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
              )}
            >
              <div className="overflow-hidden">
                <p
                  className={cn(
                    "px-5 pb-5 text-sm leading-relaxed text-muted transition-opacity duration-[var(--duration-base)]",
                    open ? "opacity-100" : "opacity-0",
                  )}
                >
                  {item.content}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
