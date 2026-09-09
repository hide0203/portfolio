import type { ReactNode, CSSProperties } from "react";

type HudAccent = "cyan" | "yellow" | "red";
type HudCut = "sm" | "md" | "lg";

const accentWrapperClass: Record<HudAccent, string> = {
  cyan: "",
  yellow: "cyber-hud-frame--yellow",
  red: "cyber-hud-frame--red",
};

const accentTextClass: Record<HudAccent, string> = {
  cyan: "text-cyber-cyan",
  yellow: "text-cyber-yellow",
  red: "text-cyber-red",
};

const cutVar: Record<HudCut, string> = {
  sm: "var(--hud-cut-sm)",
  md: "var(--hud-cut-md)",
  lg: "var(--hud-cut-lg)",
};

/** Small L-shaped corner bracket, floated just outside each corner of the frame. */
function CornerBracket({ rotate }: { rotate: 0 | 90 | 180 | 270 }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      style={{ transform: `rotate(${rotate}deg)` }}
      className="absolute"
      aria-hidden="true"
    >
      <path d="M1 9V3C1 1.9 1.9 1 3 1H9" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="1" cy="1" r="1.4" fill="currentColor" />
    </svg>
  );
}

/** Small targeting-reticle crosshair, used as a corner accent near the label readout. */
function Crosshair() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <circle cx="7" cy="7" r="3" stroke="currentColor" strokeWidth="1" />
      <line x1="7" y1="0" x2="7" y2="3.2" stroke="currentColor" strokeWidth="1" />
      <line x1="7" y1="10.8" x2="7" y2="14" stroke="currentColor" strokeWidth="1" />
      <line x1="0" y1="7" x2="3.2" y2="7" stroke="currentColor" strokeWidth="1" />
      <line x1="10.8" y1="7" x2="14" y2="7" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

/**
 * The Netrunner HUD wrapper: a clipped-corner panel (see
 * `.cyber-hud-frame__panel` in cyberpunk-core.css) plus four floating
 * corner brackets, a targeting crosshair, and top/bottom readout
 * strips — the "tech-heavy module" look, not just a colored border.
 *
 * This is the one frame primitive the rest of the app should reach
 * for. `CyberwareCard` (Step 2) wraps this rather than reimplementing
 * the shape, so a palette or corner-style change here propagates
 * everywhere automatically.
 *
 * @param accent   Which theme color traces the frame and readouts.
 *                 cyan = idle/interactive, yellow = primary/focus,
 *                 red = alert/danger. Pick based on meaning, not looks.
 * @param label    Left-aligned readout text in the top strip, e.g.
 *                 "SYS.TERMINAL" or "CABINET_01".
 * @param moduleId Right-aligned readout text in the top strip, e.g.
 *                 a fake hex address — purely decorative, sells the
 *                 "hardware module" read.
 * @param footer   Optional bottom readout strip, e.g. a status line.
 * @param cut      Corner-cut scale — "sm" for compact chips, "lg" for
 *                 hero-level panels.
 * @param interactive Adds a hover/focus glow in the frame's accent
 *                 color, for frames that are themselves a click/hover
 *                 target (project cards) rather than static chrome.
 */
export function CyberHUDFrame({
  children,
  accent = "cyan",
  label,
  moduleId,
  footer,
  cut = "md",
  interactive = false,
  className = "",
}: {
  children: ReactNode;
  accent?: HudAccent;
  label?: string;
  moduleId?: string;
  footer?: ReactNode;
  cut?: HudCut;
  /** Adds a hover/focus glow in the frame's accent color — see cyberpunk-core.css. */
  interactive?: boolean;
  className?: string;
}) {
  const cutStyle = { "--hud-cut": cutVar[cut] } as CSSProperties;
  const interactiveClass = interactive ? "cyber-hud-frame--interactive" : "";

  return (
    <div className={`relative ${accentWrapperClass[accent]} ${interactiveClass} ${className}`}>
      <div className={accentTextClass[accent]}>
        <div className="absolute -top-2 -left-2 z-10">
          <CornerBracket rotate={0} />
        </div>
        <div className="absolute -top-2 -right-2 z-10">
          <CornerBracket rotate={90} />
        </div>
        <div className="absolute -bottom-2 -right-2 z-10">
          <CornerBracket rotate={180} />
        </div>
        <div className="absolute -bottom-2 -left-2 z-10">
          <CornerBracket rotate={270} />
        </div>

        {(label || moduleId) && (
          <div className="mb-1.5 flex items-center justify-between gap-3 pl-1 pr-0.5 font-mono text-[10px] uppercase tracking-[0.2em]">
            <span className="flex items-center gap-1.5">
              <Crosshair />
              {label}
            </span>
            {moduleId ? (
              <span className="flex items-center gap-1.5 opacity-70">
                {moduleId}
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-40" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-current" />
                </span>
              </span>
            ) : null}
          </div>
        )}
      </div>

      <div className="cyber-hud-frame__panel" style={cutStyle}>
        {children}
      </div>

      {footer ? (
        <div
          className={`mt-1.5 pl-1 font-mono text-[10px] uppercase tracking-[0.15em] opacity-60 ${accentTextClass[accent]}`}
        >
          {footer}
        </div>
      ) : null}
    </div>
  );
}
