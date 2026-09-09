"use client";

import { useGlitchEffect } from "@/hooks/useGlitchEffect";

type HudAccent = "cyan" | "yellow" | "red";

/**
 * Glitching text for names and headers — a base layer that stays
 * crisp and legible at all times, plus two `attr(data-text)`
 * duplicate layers (defined per-accent in cyberpunk-core.css) that
 * get clipped and offset via the shared `glitch-shift-1`/
 * `glitch-shift-2` keyframes to produce a chromatic-split flicker.
 *
 * Built on CSS animation rather than a GSAP timeline on purpose: the
 * effect is a simple repeating clip/offset with no sequencing or
 * scroll-linking, which `@keyframes` already runs on the compositor
 * for free. GSAP earns its place later, for the boot sequence's
 * orchestrated multi-step timeline — pulling it in here would just be
 * a second animation engine doing a job CSS already does.
 *
 * Takes a `text` string rather than arbitrary children because the
 * duplicate layers render via `content: attr(data-text)`, which can
 * only ever render a string — an explicit constraint beats an API
 * that could silently drop JSX children.
 *
 * @param accent Which two colors the duplicate layers split into —
 *               see the `.glitch-text--*` rules in cyberpunk-core.css.
 */
export function GlitchText({
  text,
  accent = "yellow",
  className = "",
}: {
  text: string;
  accent?: HudAccent;
  className?: string;
}) {
  const { isGlitching, isIntense, hoverHandlers } = useGlitchEffect();

  return (
    <span
      data-text={text}
      className={[
        "glitch-text",
        `glitch-text--${accent}`,
        isGlitching ? "glitch-text--active" : "",
        isIntense ? "glitch-text--intense" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...hoverHandlers}
    >
      {text}
    </span>
  );
}
