import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "ink-atlas",
  category: "backgrounds",
  name: "Ink Atlas",
  description: "Fine contour lines trace islands that drift, merge and split in a wash of ink.",
  tags: ["contours", "map", "noise", "kinetic", "webgl"],
  trigger: "loop",
  triggerNote: "Move over the map to raise a local peak.",
  params: [
    { key: "speed", label: "Speed", control: "slider", min: 0.1, max: 2, step: 0.1, default: 1 },
    { key: "levels", label: "Levels", control: "slider", min: 6, max: 40, step: 1, default: 19 },
    { key: "warp", label: "Warp", control: "slider", min: 0.1, max: 1.5, step: 0.1, default: 0.8 },
    { key: "primary", label: "Primary color", control: "color", default: "#173334" },
    { key: "accent", label: "Accent color", control: "color", default: "#e8d9b2" },
  ],
  dependencies: [],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "Shows a static background without pointer tracking or continuous animation." },
  install: { registryPath: "r/backgrounds/ink-atlas.json" },
  credits: { inspiredBy: "vgpu examples", license: "MIT" },
  demo: {},
  status: "stable",
  createdAt: "2026-12-12",
};

export default spec;
