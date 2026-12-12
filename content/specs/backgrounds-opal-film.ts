import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "opal-film",
  category: "backgrounds",
  name: "Opal Film",
  description: "Thin iridescent membranes drift past one another in a dark field of reflected light.",
  tags: ["soap", "iridescence", "bubbles", "kinetic", "webgl"],
  trigger: "loop",
  triggerNote: "Move across the surface to shift the interference colors.",
  params: [
    { key: "speed", label: "Speed", control: "slider", min: 0.1, max: 2, step: 0.1, default: 1 },
    { key: "thickness", label: "Thickness", control: "slider", min: 1, max: 8, step: 0.25, default: 4 },
    { key: "distortion", label: "Distortion", control: "slider", min: 0.01, max: 0.15, step: 0.01, default: 0.06 },
    { key: "primary", label: "Primary color", control: "color", default: "#426aff" },
    { key: "accent", label: "Accent color", control: "color", default: "#ff98c7" },
  ],
  dependencies: [],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "Shows a static background without pointer tracking or continuous animation." },
  install: { registryPath: "r/backgrounds/opal-film.json" },
  credits: { inspiredBy: "vgpu examples", license: "MIT" },
  demo: {},
  status: "stable",
  createdAt: "2026-12-12",
};

export default spec;
