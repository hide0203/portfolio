"use client";

import { useEffect, useState } from "react";
import { useMediaQuery } from "@/hooks/useMediaQuery";

interface UseGlitchEffectOptions {
  /** Minimum gap between ambient glitch bursts, in ms. */
  minDelay?: number;
  /** Maximum gap between ambient glitch bursts, in ms. */
  maxDelay?: number;
  /** How long a single ambient burst lasts, in ms. */
  burstDuration?: number;
}

/**
 * Owns the "trigger randomly every few seconds, and aggressively on
 * hover" timing for GlitchText. Two independent triggers feed one
 * combined `isGlitching` flag:
 *
 *   - an ambient burst on a random interval (minDelay–maxDelay apart),
 *     lasting `burstDuration` — the idle "system flicker" read.
 *   - `hoverHandlers`, spread directly onto the glitching element,
 *     which holds the effect on continuously for as long as the
 *     pointer stays over it — the "aggressive on hover" read, and
 *     also surfaced separately as `isIntense` so the consumer can
 *     turn the amplitude up (see GlitchText's `--intense` modifier).
 *
 * Respects prefers-reduced-motion by disabling the ambient scheduler
 * and both flags entirely, rather than just speeding up the CSS
 * transition — a user who asked for less motion shouldn't still be
 * paying the interval-timer cost for an effect they'll never see.
 */
export function useGlitchEffect({
  minDelay = 3000,
  maxDelay = 7000,
  burstDuration = 380,
}: UseGlitchEffectOptions = {}) {
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [ambientBurst, setAmbientBurst] = useState(false);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;

    let scheduleTimeout: ReturnType<typeof setTimeout>;
    let burstTimeout: ReturnType<typeof setTimeout>;

    function scheduleNext() {
      const delay = minDelay + Math.random() * (maxDelay - minDelay);
      scheduleTimeout = setTimeout(() => {
        setAmbientBurst(true);
        burstTimeout = setTimeout(() => {
          setAmbientBurst(false);
          scheduleNext();
        }, burstDuration);
      }, delay);
    }

    scheduleNext();
    return () => {
      clearTimeout(scheduleTimeout);
      clearTimeout(burstTimeout);
    };
  }, [prefersReducedMotion, minDelay, maxDelay, burstDuration]);

  const isGlitching = !prefersReducedMotion && (ambientBurst || hovering);
  const isIntense = !prefersReducedMotion && hovering;

  return {
    isGlitching,
    isIntense,
    hoverHandlers: {
      onMouseEnter: () => setHovering(true),
      onMouseLeave: () => setHovering(false),
      onFocus: () => setHovering(true),
      onBlur: () => setHovering(false),
    },
  };
}
