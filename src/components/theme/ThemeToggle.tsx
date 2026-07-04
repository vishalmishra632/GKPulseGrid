"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { focusRing } from "@/components/layout/nav-styles";
import { useMounted } from "@/lib/hooks/useMounted";
import { cn } from "@/lib/utils";

const iconBase =
  "absolute size-5 transition-[transform,opacity] duration-[var(--duration-slow)] ease-[var(--ease-out-expo)]";

/** Header sun/moon theme toggle. The two glyphs rotate + cross-fade so the swap
 *  reads as one smooth morph. Gated on mount so the server render (theme unknown)
 *  never mismatches the client. */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useMounted();
  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={mounted ? `Switch to ${isDark ? "light" : "dark"} mode` : "Toggle theme"}
      title="Toggle theme"
      className={cn(
        "relative inline-flex size-10 items-center justify-center rounded-full border border-hairline bg-surface/60 text-foreground/85 transition-colors hover:border-accent/50 hover:bg-surface hover:text-accent",
        focusRing,
      )}
    >
      {/* Moon is the default before mount (dark is the default theme) so the
          control is never an empty circle. */}
      <Sun
        className={cn(iconBase, mounted && !isDark ? "rotate-0 opacity-100" : "rotate-90 opacity-0")}
        aria-hidden
      />
      <Moon
        className={cn(iconBase, !mounted || isDark ? "rotate-0 opacity-100" : "-rotate-90 opacity-0")}
        aria-hidden
      />
    </button>
  );
}
