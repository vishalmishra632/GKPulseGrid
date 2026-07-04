"use client";

import { ThemeProvider as NextThemeProvider } from "next-themes";
import type { ReactNode } from "react";

/** App theme context. Dark-first, class strategy (adds `.dark`/`.light` to
 *  <html>), persisted to localStorage, system preference respected. next-themes
 *  injects the blocking script that sets the class before paint, so there is no
 *  flash of the wrong theme. */
export function ThemeProvider({ children }: { children: ReactNode }) {
  return (
    <NextThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem
      disableTransitionOnChange
    >
      {children}
    </NextThemeProvider>
  );
}
