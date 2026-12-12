import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "ribbon-knot",
  category: "interaction",
  name: "Ribbon Knot",
  description: "A polished ribbon winds through a trefoil, catching light along two contrasting seams.",
  tags: ["chrome", "knot", "ribbon", "kinetic", "3d"],
  trigger: "hover",
  triggerNote: "Move across the knot to roll it and open up the weave.",
  params: [
    { key: "speed", label: "Speed", control: "slider", min: 0.1, max: 2, step: 0.1, default: 1 },
    { key: "width", label: "Width", control: "slider", min: 0.12, max: 0.54, step: 0.02, default: 0.32 },
    { key: "twist", label: "Twist", control: "slider", min: 0, max: 4, step: 0.25, default: 1.5 },
    { key: "primary", label: "Primary color", control: "color", default: "#9cadff" },
    { key: "accent", label: "Accent color", control: "color", default: "#fff1c5" },
  ],
  dependencies: ["three"],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "Shows a static composition without pointer tracking or continuous animation." },
  install: { registryPath: "r/interaction/ribbon-knot.json" },
  credits: { inspiredBy: "vgpu examples", license: "MIT" },
  demo: {},
  status: "stable",
  createdAt: "2026-12-12",
};

export default spec;
