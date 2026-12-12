import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "vector-valley",
  category: "backgrounds",
  name: "Vector Valley",
  description: "A luminous wireframe landscape streams past the viewer beneath a striped sun.",
  tags: ["terrain", "retro", "grid", "kinetic", "webgl"],
  trigger: "loop",
  triggerNote: "Move laterally to bank through the valley and vertically to change the horizon.",
  params: [
    { key: "speed", label: "Speed", control: "slider", min: 0.1, max: 2, step: 0.1, default: 1 },
    { key: "grid", label: "Grid", control: "slider", min: 6, max: 24, step: 1, default: 14 },
    { key: "relief", label: "Relief", control: "slider", min: 0.2, max: 1.6, step: 0.1, default: 1 },
    { key: "primary", label: "Primary color", control: "color", default: "#ad50ff" },
    { key: "accent", label: "Accent color", control: "color", default: "#ff724a" },
  ],
  dependencies: [],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "Shows a static background without pointer tracking or continuous animation." },
  install: { registryPath: "r/backgrounds/vector-valley.json" },
  credits: { inspiredBy: "vgpu examples", license: "MIT" },
  demo: {},
  status: "stable",
  createdAt: "2026-12-12",
};

export default spec;
