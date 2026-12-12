import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "silk-current",
  category: "backgrounds",
  name: "Silk Current",
  description: "Broad folds of satin roll across the frame with narrow streaks of reflected light.",
  tags: ["silk", "fabric", "waves", "kinetic", "webgl"],
  trigger: "loop",
  triggerNote: "Sweep over the fabric to pull the folds toward the pointer.",
  params: [
    { key: "speed", label: "Speed", control: "slider", min: 0.1, max: 2, step: 0.1, default: 1 },
    { key: "pleats", label: "Pleats", control: "slider", min: 2, max: 9, step: 0.5, default: 4 },
    { key: "sheen", label: "Sheen", control: "slider", min: 0.2, max: 2, step: 0.1, default: 1.1 },
    { key: "primary", label: "Primary color", control: "color", default: "#4c0f43" },
    { key: "accent", label: "Accent color", control: "color", default: "#ff8178" },
  ],
  dependencies: [],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "Shows a static background without pointer tracking or continuous animation." },
  install: { registryPath: "r/backgrounds/silk-current.json" },
  credits: { inspiredBy: "vgpu examples", license: "MIT" },
  demo: {},
  status: "stable",
  createdAt: "2026-12-12",
};

export default spec;
