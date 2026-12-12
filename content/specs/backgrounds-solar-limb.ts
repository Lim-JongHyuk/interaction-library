import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "solar-limb",
  category: "backgrounds",
  name: "Solar Limb",
  description: "A dark moon crosses a turbulent stellar rim, revealing a shifting corona and a bright crescent.",
  tags: ["eclipse", "space", "sun", "kinetic", "webgl"],
  trigger: "loop",
  triggerNote: "Move across the disc to steer the eclipse.",
  params: [
    { key: "speed", label: "Speed", control: "slider", min: 0.1, max: 2, step: 0.1, default: 1 },
    { key: "radius", label: "Radius", control: "slider", min: 0.15, max: 0.36, step: 0.01, default: 0.24 },
    { key: "flare", label: "Flare", control: "slider", min: 0.2, max: 2, step: 0.1, default: 1 },
    { key: "primary", label: "Primary color", control: "color", default: "#ff5515" },
    { key: "accent", label: "Accent color", control: "color", default: "#ffe6a1" },
  ],
  dependencies: [],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "Shows a static background without pointer tracking or continuous animation." },
  install: { registryPath: "r/backgrounds/solar-limb.json" },
  credits: { inspiredBy: "vgpu examples", license: "MIT" },
  demo: {},
  status: "stable",
  createdAt: "2026-12-12",
};

export default spec;
