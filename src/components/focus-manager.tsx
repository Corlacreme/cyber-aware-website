"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export function FocusManager({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const announceRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const mainContent = document.getElementById("main-content");
      if (mainContent) {
        mainContent.focus();
      }
      if (announceRef.current && document.title) {
        announceRef.current.textContent = `Navigated to ${document.title}`;
      }
    }
  }, [pathname]);

  return (
    <>
      <div
        ref={announceRef}
        className="sr-only"
        aria-live="polite"
        aria-atomic="true"
        role="status"
      />
      {children}
    </>
  );
}
