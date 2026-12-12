import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "tidal-sun",
  category: "backgrounds",
  name: "Tidal Sun",
  description: "Long swells break a setting sun into ribbons of light across a dark sea.",
  tags: ["ocean", "sunset", "waves", "kinetic", "webgl"],
  trigger: "loop",
  triggerNote: "Move the pointer to shift the sunset and its reflection.",
  params: [
    { key: "speed", label: "Speed", control: "slider", min: 0.1, max: 2, step: 0.1, default: 1 },
    { key: "swell", label: "Swell", control: "slider", min: 0.2, max: 2, step: 0.1, default: 1 },
    { key: "sunSize", label: "Sun Size", control: "slider", min: 0.04, max: 0.2, step: 0.01, default: 0.1 },
    { key: "primary", label: "Primary color", control: "color", default: "#236f92" },
    { key: "accent", label: "Accent color", control: "color", default: "#ff965b" },
  ],
  dependencies: [],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "Shows a static background without pointer tracking or continuous animation." },
  install: { registryPath: "r/backgrounds/tidal-sun.json" },
  credits: { inspiredBy: "vgpu examples", license: "MIT" },
  demo: {},
  status: "stable",
  createdAt: "2026-12-12",
};

export default spec;
