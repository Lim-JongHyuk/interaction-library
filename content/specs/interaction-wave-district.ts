import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "wave-district",
  category: "interaction",
  name: "Wave District",
  description: "A miniature grid of towers rises and falls as circular waves pass through it.",
  tags: ["city", "waves", "isometric", "kinetic", "3d"],
  trigger: "hover",
  triggerNote: "Point at the model to relocate the source of the waves.",
  params: [
    { key: "speed", label: "Speed", control: "slider", min: 0.1, max: 2, step: 0.1, default: 1 },
    { key: "height", label: "Height", control: "slider", min: 0.3, max: 1.8, step: 0.1, default: 1.1 },
    { key: "frequency", label: "Frequency", control: "slider", min: 2, max: 10, step: 0.5, default: 5 },
    { key: "primary", label: "Primary color", control: "color", default: "#739cff" },
    { key: "accent", label: "Accent color", control: "color", default: "#c0fff6" },
  ],
  dependencies: ["three"],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "Shows a static composition without pointer tracking or continuous animation." },
  install: { registryPath: "r/interaction/wave-district.json" },
  credits: { inspiredBy: "vgpu examples", license: "MIT" },
  demo: {},
  status: "stable",
  createdAt: "2026-12-12",
};

export default spec;
