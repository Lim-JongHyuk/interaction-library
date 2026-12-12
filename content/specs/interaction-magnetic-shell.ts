import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "magnetic-shell",
  category: "interaction",
  name: "Magnetic Shell",
  description: "A sphere of tapered metallic needles bristles around a traveling magnetic pole.",
  tags: ["magnetic", "spikes", "sphere", "kinetic", "3d"],
  trigger: "hover",
  triggerNote: "Point at the sphere to pull the needles toward a new pole.",
  params: [
    { key: "speed", label: "Speed", control: "slider", min: 0.1, max: 2, step: 0.1, default: 1 },
    { key: "length", label: "Length", control: "slider", min: 0.2, max: 1, step: 0.05, default: 0.85 },
    { key: "falloff", label: "Falloff", control: "slider", min: 2, max: 16, step: 1, default: 8 },
    { key: "primary", label: "Primary color", control: "color", default: "#72d1b4" },
    { key: "accent", label: "Accent color", control: "color", default: "#e6ffac" },
  ],
  dependencies: ["three"],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "Shows a static composition without pointer tracking or continuous animation." },
  install: { registryPath: "r/interaction/magnetic-shell.json" },
  credits: { inspiredBy: "vgpu examples", license: "MIT" },
  demo: {},
  status: "stable",
  createdAt: "2026-12-12",
};

export default spec;
