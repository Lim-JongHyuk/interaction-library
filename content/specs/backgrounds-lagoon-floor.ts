import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "lagoon-floor",
  category: "backgrounds",
  name: "Lagoon Floor",
  description: "A moving net of focused sunlight glides across a shallow pool.",
  tags: ["water", "caustics", "pool", "kinetic", "webgl"],
  trigger: "loop",
  triggerNote: "Move over the pool to bend the light into ripples.",
  params: [
    { key: "speed", label: "Speed", control: "slider", min: 0.1, max: 2, step: 0.1, default: 1 },
    { key: "scale", label: "Scale", control: "slider", min: 2, max: 12, step: 0.5, default: 6 },
    { key: "focus", label: "Focus", control: "slider", min: 1, max: 6, step: 0.25, default: 3 },
    { key: "primary", label: "Primary color", control: "color", default: "#005581" },
    { key: "accent", label: "Accent color", control: "color", default: "#79ffe7" },
  ],
  dependencies: [],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "Shows a static background without pointer tracking or continuous animation." },
  install: { registryPath: "r/backgrounds/lagoon-floor.json" },
  credits: { inspiredBy: "vgpu examples", license: "MIT" },
  demo: {},
  status: "stable",
  createdAt: "2026-12-12",
};

export default spec;
