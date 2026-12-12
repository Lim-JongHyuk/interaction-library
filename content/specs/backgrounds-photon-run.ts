import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "photon-run",
  category: "backgrounds",
  name: "Photon Run",
  description: "Rows of lights accelerate through a winding tunnel and leave tapered trails in perspective.",
  tags: ["tunnel", "speed", "lights", "kinetic", "webgl"],
  trigger: "loop",
  triggerNote: "Move the pointer to steer the tunnel toward a new vanishing point.",
  params: [
    { key: "speed", label: "Speed", control: "slider", min: 0.1, max: 2, step: 0.1, default: 1 },
    { key: "lanes", label: "Lanes", control: "slider", min: 12, max: 60, step: 2, default: 34 },
    { key: "trail", label: "Trail", control: "slider", min: 0.1, max: 0.8, step: 0.05, default: 0.45 },
    { key: "primary", label: "Primary color", control: "color", default: "#467bff" },
    { key: "accent", label: "Accent color", control: "color", default: "#ff5927" },
  ],
  dependencies: [],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "Shows a static background without pointer tracking or continuous animation." },
  install: { registryPath: "r/backgrounds/photon-run.json" },
  credits: { inspiredBy: "vgpu examples", license: "MIT" },
  demo: {},
  status: "stable",
  createdAt: "2026-12-12",
};

export default spec;
