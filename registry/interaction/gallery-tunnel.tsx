"use client";

import ImageBox from "./_lib/gallery-tunnel-renderer";

export type GalleryTunnelProps = Parameters<typeof ImageBox>[0];

/** Catalog adapter for the independent Originkit Gallery Tunnel source. */
export function GalleryTunnel(props: GalleryTunnelProps) {
  return <ImageBox {...props} style={{ minHeight: 360, ...props.style }} />;
}
