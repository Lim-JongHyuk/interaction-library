import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "helix-stack",
  category: "interaction",
  name: "Helix Stack",
  description: "A stack of beveled fins twists in sequence around a polished central spindle.",
  tags: ["helix", "sculpture", "metal", "kinetic", "3d"],
  trigger: "hover",
  triggerNote: "Move horizontally to wind the stack and vertically to tilt its axis.",
  params: [
    { key: "speed", label: "Speed", control: "slider", min: 0.1, max: 2, step: 0.1, default: 1 },
    { key: "twist", label: "Twist", control: "slider", min: 0.5, max: 5, step: 0.1, default: 2.8 },
    { key: "spacing", label: "Spacing", control: "slider", min: 0.08, max: 0.16, step: 0.005, default: 0.125 },
    { key: "primary", label: "Primary color", control: "color", default: "#ff6527" },
    { key: "accent", label: "Accent color", control: "color", default: "#ffc46b" },
  ],
  dependencies: ["three"],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "Shows a static composition without pointer tracking or continuous animation." },
  install: { registryPath: "r/interaction/helix-stack.json" },
  credits: { inspiredBy: "vgpu examples", license: "MIT" },
  demo: {},
  status: "stable",
  createdAt: "2026-12-12",
};

export default spec;
