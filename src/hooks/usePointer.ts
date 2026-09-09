"use client";

import { useEffect, useRef } from "react";

export interface PointerState {
  /** Normalized -1 (left) to 1 (right) */
  x: number;
  /** Normalized -1 (bottom) to 1 (top) */
  y: number;
}

/**
 * Tracks the pointer in normalized device-coordinate space via a ref.
 * Deliberately NOT useState — this updates on every pointermove and a
 * WebGL scene should read it once per animation frame, not re-render
 * the React tree 60x/sec.
 *
 * Listens on `window` rather than the canvas itself, because the
 * canvas is rendered with `pointer-events: none` (see
 * CanvasBackground.tsx) so it never blocks clicks on real UI sitting
 * above it.
 */
export function usePointer() {
  const pointer = useRef<PointerState>({ x: 0, y: 0 });

  useEffect(() => {
    function handlePointerMove(event: PointerEvent) {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -(event.clientY / window.innerHeight) * 2 + 1;
    }
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, []);

  return pointer;
}
