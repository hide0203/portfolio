"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { ReactLenis, type LenisRef } from "lenis/react";
import "lenis/dist/lenis.css";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useMediaQuery } from "@/hooks/useMediaQuery";

/**
 * Wraps the whole app in Lenis's smooth scroll and hands its
 * requestAnimationFrame loop to GSAP's ticker. This is the one thing
 * every later scroll animation (parallax, pinning, text reveals) will
 * depend on, so it lives at the very top of the tree in layout.tsx.
 */
export function SmoothScroller({ children }: { children: ReactNode }) {
  const lenisRef = useRef<LenisRef>(null);
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  useEffect(() => {
    if (reducedMotion) return;

    function update(time: number) {
      // Lenis expects milliseconds; GSAP's ticker hands us seconds.
      lenisRef.current?.lenis?.raf(time * 1000);
    }
    gsap.ticker.add(update);
    // Let ScrollTrigger recompute pin/start/end positions against the
    // Lenis-controlled scroll container once it's mounted.
    ScrollTrigger.refresh();

    return () => gsap.ticker.remove(update);
  }, [reducedMotion]);

  // Respect the OS-level motion preference: fall back to native scroll
  // entirely rather than just speeding up the lerp.
  if (reducedMotion) return <>{children}</>;

  return (
    <ReactLenis
      root
      ref={lenisRef}
      options={{
        lerp: 0.1,
        duration: 1.2,
        smoothWheel: true,
        anchors: true,
        autoRaf: false,
      }}
    >
      {children}
    </ReactLenis>
  );
}
