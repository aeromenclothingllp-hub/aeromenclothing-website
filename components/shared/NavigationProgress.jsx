"use client";

/**
 * NavigationProgress — a thin brand-coloured progress bar shown at the very
 * top of the screen during every client-side route change.
 *
 * Zero external dependencies: uses usePathname to detect navigation start/end
 * and a CSS animation to simulate progress. The bar completes when the new
 * page mounts (pathname changes).
 */

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

// Clears every timer ID in an array ref and empties it
function clearAllTimers(timerArrayRef) {
  timerArrayRef.current.forEach(clearTimeout);
  timerArrayRef.current = [];
}

export default function NavigationProgress() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const [width, setWidth] = useState(0);
  const prevPathname = useRef(pathname);
  // Store ALL active timer IDs so every one can be cancelled on cleanup
  const timers = useRef([]);

  // pathname changed → navigation completed, finish the bar
  useEffect(() => {
    if (prevPathname.current !== pathname) {
      prevPathname.current = pathname;
      clearAllTimers(timers);

      setWidth(100);

      // Fade out after a short hold at 100%
      const t = setTimeout(() => {
        setVisible(false);
        setWidth(0);
      }, 400);
      timers.current.push(t);
    }

    return () => clearAllTimers(timers);
  }, [pathname]);

  // Detect navigation START via click on internal <a> elements
  useEffect(() => {
    const handleClick = (e) => {
      const anchor = e.target.closest("a[href]");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href) return;

      // Skip: external, hash-only, same page, javascript:, or empty
      if (
        href.startsWith("http") ||
        href.startsWith("//") ||
        href.startsWith("#") ||
        href === "" ||
        href === pathname ||
        href.startsWith("javascript")
      ) return;

      // Real internal navigation — start the progress bar
      clearAllTimers(timers);

      setVisible(true);
      setWidth(15);

      // Simulate incremental progress over ~2s
      // All IDs are stored so they can ALL be cancelled if navigation
      // completes earlier than expected.
      [
        [300, 60],
        [900, 80],
        [1800, 90],
      ].forEach(([delay, target]) => {
        const t = setTimeout(() => setWidth(target), delay);
        timers.current.push(t);
      });
    };

    document.addEventListener("click", handleClick, true);
    return () => {
      document.removeEventListener("click", handleClick, true);
      clearAllTimers(timers);
    };
  }, [pathname]);

  if (!visible && width === 0) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        zIndex: 9999,
        height: 3,
        width: `${width}%`,
        background: "linear-gradient(90deg, #021137, #1a4fc4, #4a90e2)",
        transition:
          width === 100
            ? "width 0.2s ease-out, opacity 0.3s ease 0.4s"
            : "width 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
        opacity: visible ? 1 : 0,
        borderRadius: "0 2px 2px 0",
        boxShadow: "0 0 8px rgba(74, 144, 226, 0.6)",
        pointerEvents: "none",
      }}
    />
  );
}
