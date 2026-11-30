"use client";

import { Component, Suspense, type ReactNode } from "react";
import { registryComponents } from "@/lib/registry-components";

class PreviewBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

export function RegistryPreview({
  id,
  values,
  loading,
  unavailable,
}: {
  id: string;
  values: Record<string, unknown>;
  loading: ReactNode;
  unavailable: ReactNode;
}) {
  const Preview = registryComponents[id];
  if (!Preview) return unavailable;

  return (
    <PreviewBoundary fallback={unavailable}>
      <Suspense fallback={loading}>
        <Preview {...values} />
      </Suspense>
    </PreviewBoundary>
  );
}
