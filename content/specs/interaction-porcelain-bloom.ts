import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "porcelain-bloom",
  category: "interaction",
  name: "Porcelain Bloom",
  description: "Overlapping porcelain petals unfurl in spirals around a gold seed head.",
  tags: ["flower", "petals", "spiral", "kinetic", "3d"],
  trigger: "hover",
  triggerNote: "Move in to open the flower and tilt it toward the pointer.",
  params: [
    { key: "speed", label: "Speed", control: "slider", min: 0.1, max: 2, step: 0.1, default: 1 },
    { key: "opening", label: "Opening", control: "slider", min: 0.2, max: 1, step: 0.05, default: 0.65 },
    { key: "curl", label: "Curl", control: "slider", min: 0.1, max: 1, step: 0.05, default: 0.55 },
    { key: "primary", label: "Primary color", control: "color", default: "#fff1f9" },
    { key: "accent", label: "Accent color", control: "color", default: "#ffa72e" },
  ],
  dependencies: ["three"],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "Shows a static composition without pointer tracking or continuous animation." },
  install: { registryPath: "r/interaction/porcelain-bloom.json" },
  credits: { inspiredBy: "vgpu examples", license: "MIT" },
  demo: {},
  status: "stable",
  createdAt: "2026-12-12",
};

export default spec;
