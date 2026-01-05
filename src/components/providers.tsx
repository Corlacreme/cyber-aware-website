"use client";

import type { ReactNode } from "react";
import { ThemeProvider } from "@/src/components/theme-provider";
import { FocusManager } from "@/src/components/focus-manager";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem={true}>
      <FocusManager>{children}</FocusManager>
    </ThemeProvider>
  );
}