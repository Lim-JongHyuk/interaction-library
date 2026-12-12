import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "spring-lattice",
  category: "interaction",
  name: "Spring Lattice",
  description: "A compact cube separates into a staggered lattice of rounded blocks and springs back into place.",
  tags: ["spring", "cube", "blocks", "kinetic", "3d"],
  trigger: "hover",
  triggerNote: "Hover to expand the cube and pivot it around its center.",
  params: [
    { key: "speed", label: "Speed", control: "slider", min: 0.1, max: 2, step: 0.1, default: 1 },
    { key: "gap", label: "Gap", control: "slider", min: 0.05, max: 0.55, step: 0.05, default: 0.3 },
    { key: "stagger", label: "Stagger", control: "slider", min: 0.1, max: 0.8, step: 0.05, default: 0.4 },
    { key: "primary", label: "Primary color", control: "color", default: "#b098fe" },
    { key: "accent", label: "Accent color", control: "color", default: "#eaff78" },
  ],
  dependencies: ["three"],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "Shows a static composition without pointer tracking or continuous animation." },
  install: { registryPath: "r/interaction/spring-lattice.json" },
  credits: { inspiredBy: "vgpu examples", license: "MIT" },
  demo: {},
  status: "stable",
  createdAt: "2026-12-12",
};

export default spec;
