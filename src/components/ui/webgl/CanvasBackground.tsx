"use client";

import dynamic from "next/dynamic";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { webglConfig } from "@/lib/webgl/config";
import { WebglErrorBoundary } from "./WebglErrorBoundary";

// Three.js touches `window`/WebGL at import time, so this must never
// run during SSR or static prerendering.
const Scene = dynamic(() => import("./Scene").then((m) => m.Scene), { ssr: false });

/**
 * Fixed, full-viewport WebGL layer that sits behind all page content.
 * Mount this once, near the top of app/layout.tsx — it does not need
 * to be re-mounted per route or per section.
 *
 * Renders nothing (no Canvas, no Three.js bundle cost) when
 * `prefers-reduced-motion: reduce` is set. On narrow/mobile
 * viewports it stays enabled but scales the particle count down —
 * see config.ts — rather than disabling outright, since a fully
 * static hero looks broken next to an animated one if someone
 * resizes a window or rotates a tablet mid-session.
 */
export function CanvasBackground() {
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const isSmallViewport = useMediaQuery("(max-width: 767px)");

  if (prefersReducedMotion) return null;

  const particleCount = isSmallViewport
    ? webglConfig.particles.countMobile
    : webglConfig.particles.count;

  return (
    <div className="pointer-events-none fixed inset-0 -z-10" aria-hidden="true">
      <WebglErrorBoundary>
        <Scene particleCount={particleCount} />
      </WebglErrorBoundary>
    </div>
  );
}
