"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import type { NavItem } from "@/content/navigation";
import { cn } from "@/lib/utils";
import { focusRing, navLink } from "./nav-styles";

type NavDropdownProps = {
  item: NavItem;
};

/** A header nav item with a submenu, as an accessible disclosure: the trigger is
 *  a real button (aria-expanded/haspopup/controls), opens on click or hover, and
 *  closes on Escape or an outside click. Closed panel leaves the tab order. */
export function NavDropdown({ item }: NavDropdownProps) {
  const [open, setOpen] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) {
      return;
    }
    const handlePointerDown = (event: PointerEvent) => {
      if (container.current && !container.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    };
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div
      ref={container}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={(event) => {
        if (!container.current?.contains(event.relatedTarget as Node | null)) {
          setOpen(false);
        }
      }}
    >
      <button
        ref={trigger}
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen(true)}
        className={navLink}
      >
        {item.label}
        <ChevronDown
          className={cn(
            "size-4 transition-transform duration-[var(--duration-base)]",
            open && "rotate-180",
          )}
          aria-hidden
        />
      </button>
      <div
        id={menuId}
        className={cn(
          "absolute left-0 top-full pt-3 transition-[opacity,transform] duration-[var(--duration-base)] ease-[var(--ease-out-expo)]",
          open
            ? "visible translate-y-0 opacity-100"
            : "invisible pointer-events-none translate-y-1 opacity-0",
        )}
      >
        <div className="min-w-60 rounded-xl border border-border bg-surface/95 p-2 shadow-lg backdrop-blur-xl">
          {item.children?.map((child) => (
            <Link
              key={child.href}
              href={child.href}
              onClick={() => setOpen(false)}
              className={cn(
                "block rounded-lg px-3 py-2 text-sm text-muted transition-colors hover:bg-surface-raised hover:text-foreground",
                focusRing,
              )}
            >
              {child.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
