import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "particle-loom",
  category: "interaction",
  name: "Particle Loom",
  description: "A cloud of luminous points threads itself through a sphere, a torus and a rippling sheet.",
  tags: ["particles", "morph", "spring", "kinetic", "3d"],
  trigger: "hover",
  triggerNote: "Hover to disperse the points and steer the cloud. Move away to let it reform.",
  params: [
    { key: "speed", label: "Speed", control: "slider", min: 0.1, max: 2, step: 0.1, default: 1 },
    { key: "scatter", label: "Scatter", control: "slider", min: 0.1, max: 1.5, step: 0.1, default: 0.8 },
    { key: "size", label: "Size", control: "slider", min: 0.01, max: 0.06, step: 0.005, default: 0.025 },
    { key: "primary", label: "Primary color", control: "color", default: "#83f9ee" },
    { key: "accent", label: "Accent color", control: "color", default: "#5466ff" },
  ],
  dependencies: ["three"],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "Shows a static composition without pointer tracking or continuous animation." },
  install: { registryPath: "r/interaction/particle-loom.json" },
  credits: { inspiredBy: "vgpu examples", license: "MIT" },
  demo: {},
  status: "stable",
  createdAt: "2026-12-12",
};

export default spec;
