"use client";

import { Component, type ReactNode } from "react";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

/**
 * The WebGL background is a visual enhancement, never a load-bearing
 * part of the page. If Three.js throws (no WebGL context, driver
 * issue, context loss on a flaky mobile GPU), fail silently rather
 * than taking the rest of the site down with it.
 */
export class WebglErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: unknown) {
    if (process.env.NODE_ENV === "development") {
      console.warn("[webgl] background disabled after render error:", error);
    }
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}
