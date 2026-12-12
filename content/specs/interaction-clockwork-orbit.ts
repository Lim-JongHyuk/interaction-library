import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "clockwork-orbit",
  category: "interaction",
  name: "Clockwork Orbit",
  description: "Nested brass gimbals carry small satellites around a suspended core.",
  tags: ["orbit", "brass", "rings", "kinetic", "3d"],
  trigger: "hover",
  triggerNote: "Tilt the rings with the pointer and watch their orbital planes separate.",
  params: [
    { key: "speed", label: "Speed", control: "slider", min: 0.1, max: 2, step: 0.1, default: 1 },
    { key: "inclination", label: "Inclination", control: "slider", min: 0.1, max: 1.5, step: 0.1, default: 0.9 },
    { key: "satelliteSize", label: "Satellite Size", control: "slider", min: 0.06, max: 0.24, step: 0.01, default: 0.14 },
    { key: "primary", label: "Primary color", control: "color", default: "#ffba65" },
    { key: "accent", label: "Accent color", control: "color", default: "#81e4ed" },
  ],
  dependencies: ["three"],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "Shows a static composition without pointer tracking or continuous animation." },
  install: { registryPath: "r/interaction/clockwork-orbit.json" },
  credits: { inspiredBy: "vgpu examples", license: "MIT" },
  demo: {},
  status: "stable",
  createdAt: "2026-12-12",
};

export default spec;
