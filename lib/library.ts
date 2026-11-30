import type { MotionSpec } from "@/lib/spec";

export type LibraryEntry = Pick<MotionSpec, "category" | "slug" | "name" | "description" | "tags">;

export type CatalogEntry = LibraryEntry & Pick<MotionSpec, "trigger"> & {
  previewProps: MotionSpec["demo"];
};

const featuredSlugs = [
  "ripple-distortion", "molten-metal", "web-threads",
  "halftone-reveal", "fluid-glass", "swarm-cursor",
];

export function featuredComponents<T extends Pick<MotionSpec, "slug">>(specs: T[]) {
  const entries = new Map(specs.map((spec) => [spec.slug, spec]));
  return featuredSlugs.flatMap((slug) => {
    const spec = entries.get(slug);
    return spec ? [spec] : [];
  });
}

export function needsPreviewHeight(spec: Pick<MotionSpec, "category" | "slug">) {
  return spec.category === "backgrounds" ||
    (spec.category === "data" && ["location-globe", "thermal-heatmap"].includes(spec.slug)) ||
    (spec.category === "interaction" && spec.slug === "dot-field");
}
