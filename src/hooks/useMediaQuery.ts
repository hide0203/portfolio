"use client";

import { useSyncExternalStore } from "react";

function subscribe(query: string, callback: () => void) {
  const mediaQueryList = window.matchMedia(query);
  mediaQueryList.addEventListener("change", callback);
  return () => mediaQueryList.removeEventListener("change", callback);
}

/**
 * SSR-safe media query hook.
 *
 * Deliberately built on useSyncExternalStore rather than the more
 * common `useEffect(() => setState(...))` pattern: that pattern
 * calls setState synchronously inside an effect body, which causes
 * an extra cascading render and trips React's `set-state-in-effect`
 * lint rule. useSyncExternalStore is the primitive React designed
 * specifically for "read a value from outside React that can change
 * out from under you" — it supplies a safe server snapshot (`false`,
 * since `window` doesn't exist during SSR) and reconciles to the
 * real value on the client automatically, without any manual effect.
 *
 * Usage:
 *   const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
 *   const isMobile = useMediaQuery("(max-width: 767px)");
 */
export function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (callback) => subscribe(query, callback),
    () => window.matchMedia(query).matches,
    () => false
  );
}
