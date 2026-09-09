/**
 * Persistent CRT scanline + vignette layer, mounted once in
 * app/layout.tsx above everything else. No JS, no state, no client
 * directive needed — it's two absolutely-positioned gradient divs
 * that the browser composites once and never touches again.
 *
 * Sits at z-50 (above page content, below the boot loader / cursor
 * layers we'll add in a later pass) and never intercepts pointer
 * events, so it can't break clicks or hovers underneath it.
 */
export function CyberOverlay() {
  return (
    <div className="crt-overlay" aria-hidden="true">
      <div className="crt-overlay__scanlines" />
      <div className="crt-overlay__vignette" />
    </div>
  );
}
