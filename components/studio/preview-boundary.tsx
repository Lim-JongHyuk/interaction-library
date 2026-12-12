"use client";

import { Component, type ReactNode } from "react";

/** Keep a failed demo from taking down navigation, controls and source code. */
export class PreviewBoundary extends Component<{ children: ReactNode; fallback?: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() { return { failed: true }; }

  render() {
    if (this.state.failed) return this.props.fallback ?? (
      <div role="status" className="max-w-sm p-6 text-center text-sm text-muted-foreground">
        <p>This preview could not be displayed.</p>
        <p className="mt-2">Try Replay or reset the properties. The source code is still available below.</p>
      </div>
    );
    return this.props.children;
  }
}
