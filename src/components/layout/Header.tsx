"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { useMotionValueEvent, useScroll } from "motion/react";
import { useCallback, useState } from "react";
import { Magnetic } from "@/components/motion/Magnetic";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { mainNav } from "@/content/navigation";
import { cn } from "@/lib/utils";
import { MobileDrawer } from "./MobileDrawer";
import { NavDropdown } from "./NavDropdown";
import { focusRing, navLink } from "./nav-styles";

/** Sticky site header: transparent over the hero, solid once scrolled, with an
 *  accessible Services dropdown and a drawer on small screens. */
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (value) => {
    const isPast = value > 8;
    setScrolled((previous) => (previous === isPast ? previous : isPast));
  });

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-[var(--duration-base)]",
        scrolled ? "border-border bg-canvas/80 backdrop-blur-xl" : "border-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-gutter">
        <Link
          href="/"
          aria-label="GKPulseGrid home"
          className={cn("inline-flex min-h-11 items-center rounded-full", focusRing)}
        >
          <Logo />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {mainNav.map((item) =>
            item.children ? (
              <NavDropdown key={item.label} item={item} />
            ) : (
              <Link key={item.label} href={item.href} className={navLink}>
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <ThemeToggle />
          <Magnetic className="hidden lg:inline-flex">
            <Button href="/contact" size="md">
              Get a Free Quote
            </Button>
          </Magnetic>
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open menu"
            aria-haspopup="dialog"
            aria-expanded={drawerOpen}
            aria-controls="site-menu"
            className={cn(
              "inline-flex size-11 items-center justify-center rounded-full text-foreground transition-colors hover:bg-surface lg:hidden",
              focusRing,
            )}
          >
            <Menu className="size-5" aria-hidden />
          </button>
        </div>
      </div>

      <MobileDrawer open={drawerOpen} onClose={closeDrawer} />
    </header>
  );
}
