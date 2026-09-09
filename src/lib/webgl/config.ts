/**
 * Single source of truth for the WebGL background's look and feel.
 * Change values here rather than inside the scene components.
 *
 * Netrunner palette: particles read as two-tone "data nodes" (mostly
 * cyan, a minority flagged yellow) rather than a flat single color,
 * and a sparse set of connecting lines gives the "neural net" read
 * the brief asked for. Red is deliberately NOT used here — it's
 * reserved sitewide for danger/alert states, and scattering it across
 * ambient background decoration would dilute that meaning.
 */
export const webglConfig = {
  particles: {
    count: 900,
    countMobile: 350, // fewer on small/coarse-pointer viewports for battery + fill-rate
    colorPrimary: "#00f0ff", // cyber-cyan — the majority of "data nodes"
    colorAccent: "#fcee0a", // cyber-yellow — a minority, read as flagged/active nodes
    accentRatio: 0.15, // fraction of particles that render as colorAccent instead of colorPrimary
    size: 0.028,
    opacity: 0.7,
    minRadius: 4,
    maxRadius: 8,
  },
  wireframe: {
    color: "#00f0ff", // cyber-cyan, dim — the low-poly "grid" shell
    opacity: 0.12,
    radius: 2.2,
    detail: 1, // icosahedron subdivision level
  },
  neuralNet: {
    // Static connecting lines between nearby particles — computed
    // once on mount (see ParticleField's useMemo), not per frame, so
    // this costs nothing at 60fps regardless of connection count.
    enabled: true,
    color: "#00f0ff",
    opacity: 0.1,
    maxDistance: 1.35, // world units — particles closer than this may connect
    maxConnections: 220, // hard cap so dense areas can't blow up the line count
  },
  motion: {
    idleRotationSpeedY: 0.045,
    idleRotationSpeedX: 0.015,
    pointerTiltStrength: 0.22, // max radians of tilt toward the pointer
    pointerEase: 0.035, // lerp factor per frame — lower = smoother/laggier
  },
  camera: {
    position: [0, 0, 6] as [number, number, number],
    fov: 45,
  },
} as const;
