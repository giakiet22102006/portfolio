"use client";

import { useCallback, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const SAFETY_TIMEOUT_MS = 10_000;
const RESET_AFTER_DONE_MS = 420;

function isPlainLeftClick(event: MouseEvent): boolean {
  return (
    event.button === 0 &&
    !event.defaultPrevented &&
    !event.metaKey &&
    !event.ctrlKey &&
    !event.shiftKey &&
    !event.altKey
  );
}

/**
 * 2px top-edge route transition progress bar driven purely by DOM data-state
 * attributes and GPU-composited scaleX/opacity transitions (zero React re-renders).
 */
export function RouteProgressBar() {
  const pathname = usePathname();
  const barRef = useRef<HTMLDivElement>(null);
  const timersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  }, []);

  const finish = useCallback(() => {
    const bar = barRef.current;
    if (!bar || bar.dataset.state !== "loading") {
      return;
    }
    clearTimers();
    bar.dataset.state = "done";
    timersRef.current.push(
      window.setTimeout(() => {
        if (barRef.current) {
          barRef.current.dataset.state = "idle";
        }
      }, RESET_AFTER_DONE_MS)
    );
  }, [clearTimers]);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (!isPlainLeftClick(event)) {
        return;
      }

      const anchor = (event.target as Element | null)?.closest?.("a[href]");
      if (!(anchor instanceof HTMLAnchorElement)) {
        return;
      }
      if (anchor.target && anchor.target !== "_self") {
        return;
      }
      if (anchor.hasAttribute("download")) {
        return;
      }

      let url: URL;
      try {
        url = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }

      // Only trigger on same-origin pathname transitions (hash/query jumps stay instant)
      if (
        url.origin !== window.location.origin ||
        url.pathname === window.location.pathname
      ) {
        return;
      }

      const bar = barRef.current;
      if (!bar) {
        return;
      }

      clearTimers();
      bar.dataset.state = "idle";
      // Flush layout once so scaleX cleanly restarts from 0 on back-to-back clicks
      void bar.offsetWidth;
      bar.dataset.state = "loading";
      timersRef.current.push(window.setTimeout(finish, SAFETY_TIMEOUT_MS));
    };

    document.addEventListener("click", handleClick, { capture: true });
    return () => {
      document.removeEventListener("click", handleClick, { capture: true });
      clearTimers();
    };
  }, [clearTimers, finish]);

  useEffect(() => {
    finish();
  }, [pathname, finish]);

  return (
    <div
      ref={barRef}
      aria-hidden="true"
      data-state="idle"
      className="pf-route-progress"
    />
  );
}
