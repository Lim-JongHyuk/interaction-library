import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "orbital-tracks",
  category: "data",
  name: "Orbital Tracks",
  description: "두 궤도에서 서로 다른 속도로 위성이 공전하는 궤도 다이어그램.",
  tags: ["orbit","diagram","satellite"],
  trigger: "loop",
  params: [
    { key: "period", label: "Orbit period (s)", control: "slider", min: 4, max: 30, step: 1, default: 12 },
    { key: "accent", label: "Satellite", control: "color", default: "#a5f3fc" },
    { key: "reverse", label: "Reverse", control: "toggle", default: false },
  ],
  dependencies: [],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "회전을 멈추고 두 궤도 위의 위성을 표시합니다." },
  install: { registryPath: "r/data/orbital-tracks.json" },
  credits: { inspiredBy: "Magic UI · Orbiting Circles", inspirationUrl: "https://magicui.design/docs/components/orbiting-circles" },
  demo: {},
  status: "stable",
  createdAt: "2026-11-29",
};

export default spec;
