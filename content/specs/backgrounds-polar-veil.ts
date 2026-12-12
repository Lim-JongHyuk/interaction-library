import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "polar-veil",
  category: "backgrounds",
  name: "Polar Veil",
  description: "Layered curtains of light ripple above a field of fine stars.",
  tags: ["aurora", "stars", "sky", "kinetic", "webgl"],
  trigger: "loop",
  triggerNote: "Guide the curtains sideways or lift them toward the top of the sky.",
  params: [
    { key: "speed", label: "Speed", control: "slider", min: 0.1, max: 2, step: 0.1, default: 1 },
    { key: "folds", label: "Folds", control: "slider", min: 1, max: 6, step: 0.25, default: 3 },
    { key: "intensity", label: "Intensity", control: "slider", min: 0.3, max: 2, step: 0.1, default: 1.2 },
    { key: "primary", label: "Primary color", control: "color", default: "#35f9bb" },
    { key: "accent", label: "Accent color", control: "color", default: "#8654fd" },
  ],
  dependencies: [],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "Shows a static background without pointer tracking or continuous animation." },
  install: { registryPath: "r/backgrounds/polar-veil.json" },
  credits: { inspiredBy: "vgpu examples", license: "MIT" },
  demo: {},
  status: "stable",
  createdAt: "2026-12-12",
};

export default spec;
