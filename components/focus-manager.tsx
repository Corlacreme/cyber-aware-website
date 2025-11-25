"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function FocusManager({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window !== "undefined") {
      const mainContent = document.querySelector("main");
      if (mainContent) {
        mainContent.setAttribute("tabindex", "-1");
        mainContent.focus();
      }
    }
  }, [pathname]);

  return <>{children}</>;
}
