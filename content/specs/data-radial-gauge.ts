import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "radial-gauge",
  category: "data",
  name: "Radial Gauge",
  description: "숫자와 함께 원형 눈금이 채워져 작업의 진행률을 보여 줍니다.",
  tags: ["progress","gauge","metric"],
  trigger: "mount",
  params: [
    { key: "value", label: "Progress (%)", control: "slider", min: 0, max: 100, step: 1, default: 72 },
    { key: "thickness", label: "Ring width", control: "slider", min: 3, max: 14, step: 1, default: 8 },
    { key: "accent", label: "Progress color", control: "color", default: "#c6f68d" },
  ],
  dependencies: [],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "채우기 애니메이션을 생략하고 현재 진행률을 즉시 표시합니다." },
  install: { registryPath: "r/data/radial-gauge.json" },
  credits: { inspiredBy: "Magic UI · Animated Circular Progress Bar", inspirationUrl: "https://magicui.design/docs/components/animated-circular-progress-bar" },
  demo: {},
  status: "stable",
  createdAt: "2026-11-29",
};

export default spec;
