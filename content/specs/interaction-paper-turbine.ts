import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "paper-turbine",
  category: "interaction",
  name: "Paper Turbine",
  description: "Pleated paper blades fan outward in sequence to form a rotating pinwheel.",
  tags: ["origami", "fan", "paper", "kinetic", "3d"],
  trigger: "hover",
  triggerNote: "Hover over the blades to pitch them forward and spread the fan.",
  params: [
    { key: "speed", label: "Speed", control: "slider", min: 0.1, max: 2, step: 0.1, default: 1 },
    { key: "pitch", label: "Pitch", control: "slider", min: 0.1, max: 1.2, step: 0.05, default: 0.65 },
    { key: "reach", label: "Reach", control: "slider", min: 0.6, max: 1, step: 0.05, default: 0.9 },
    { key: "primary", label: "Primary color", control: "color", default: "#f25029" },
    { key: "accent", label: "Accent color", control: "color", default: "#ffc2a3" },
  ],
  dependencies: ["three"],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "Shows a static composition without pointer tracking or continuous animation." },
  install: { registryPath: "r/interaction/paper-turbine.json" },
  credits: { inspiredBy: "vgpu examples", license: "MIT" },
  demo: {},
  status: "stable",
  createdAt: "2026-12-12",
};

export default spec;
