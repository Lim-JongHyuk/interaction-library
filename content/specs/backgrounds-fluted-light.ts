import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "fluted-light",
  category: "backgrounds",
  name: "Fluted Light",
  description: "Moving pools of color stretch and split behind vertical ridges of optical glass.",
  tags: ["glass", "refraction", "light", "kinetic", "webgl"],
  trigger: "loop",
  triggerNote: "Sweep across the glass to shift the refraction and lift the highlights.",
  params: [
    { key: "speed", label: "Speed", control: "slider", min: 0.1, max: 2, step: 0.1, default: 1 },
    { key: "flutes", label: "Flutes", control: "slider", min: 8, max: 64, step: 1, default: 32 },
    { key: "refraction", label: "Refraction", control: "slider", min: 0.01, max: 0.25, step: 0.01, default: 0.09 },
    { key: "primary", label: "Primary color", control: "color", default: "#293fff" },
    { key: "accent", label: "Accent color", control: "color", default: "#ff7548" },
  ],
  dependencies: [],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "Shows a static background without pointer tracking or continuous animation." },
  install: { registryPath: "r/backgrounds/fluted-light.json" },
  credits: { inspiredBy: "vgpu examples", license: "MIT" },
  demo: {},
  status: "stable",
  createdAt: "2026-12-12",
};

export default spec;
