"use client";

import { useEffect, useRef } from "react";
import { nextFocusIndex } from "./nextFocusIndex";

export function ArrowKeyNavigation({ children }: { children: React.ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function moveFocus(event: KeyboardEvent) {
      if (event.defaultPrevented) return;
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;

      // The page behind an open dialog cannot take the focus.
      const area = containerRef.current?.querySelector("dialog[open]") ?? containerRef.current;
      const focusables = Array.from(
        area?.querySelectorAll<HTMLElement>(
          "a[href], button:not(:disabled), input:not(:disabled)",
        ) ?? [],
      );
      const current = focusables.findIndex(
        (element) => element === document.activeElement,
      );
      const inTextField = document.activeElement instanceof HTMLInputElement;
      const next = nextFocusIndex(event.key, current, focusables.length, inTextField);
      if (next === null) return;

      event.preventDefault();
      focusables[next].focus();
    }

    window.addEventListener("keydown", moveFocus);
    return () => window.removeEventListener("keydown", moveFocus);
  }, []);

  return <div ref={containerRef}>{children}</div>;
}
