import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "pendulum-choir",
  category: "interaction",
  name: "Pendulum Choir",
  description: "A row of suspended metal spheres drifts in and out of phase as the strings get longer.",
  tags: ["pendulum", "physics", "wave", "kinetic", "3d"],
  trigger: "hover",
  triggerNote: "Move sideways to look along the row and upward to lift the viewpoint.",
  params: [
    { key: "speed", label: "Speed", control: "slider", min: 0.1, max: 2, step: 0.1, default: 1 },
    { key: "swing", label: "Swing", control: "slider", min: 0.15, max: 0.85, step: 0.05, default: 0.6 },
    { key: "spread", label: "Spread", control: "slider", min: 0.01, max: 0.09, step: 0.005, default: 0.04 },
    { key: "primary", label: "Primary color", control: "color", default: "#b4c5d9" },
    { key: "accent", label: "Accent color", control: "color", default: "#fe633b" },
  ],
  dependencies: ["three"],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "Shows a static composition without pointer tracking or continuous animation." },
  install: { registryPath: "r/interaction/pendulum-choir.json" },
  credits: { inspiredBy: "vgpu examples", license: "MIT" },
  demo: {},
  status: "stable",
  createdAt: "2026-12-12",
};

export default spec;
