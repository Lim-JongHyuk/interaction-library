import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "horizon-grid",
  category: "backgrounds",
  name: "Horizon Grid",
  description: "수평선 아래 원근 격자가 앞으로 흐르는 신스웨이브 배경.",
  tags: ["grid","perspective","synthwave"],
  trigger: "loop",
  params: [
    { key: "spacing", label: "Grid spacing", control: "slider", min: 24, max: 76, step: 2, default: 44 },
    { key: "duration", label: "Travel time (s)", control: "slider", min: 0.5, max: 6, step: 0.5, default: 2 },
    { key: "accent", label: "Grid lines", control: "color", default: "#dc82ff" },
  ],
  dependencies: [],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "원근 격자와 해는 그대로 표시하고 바닥의 이동을 멈춥니다." },
  install: { registryPath: "r/backgrounds/horizon-grid.json" },
  credits: { inspiredBy: "Magic UI · Retro Grid", inspirationUrl: "https://magicui.design/docs/components/retro-grid" },
  demo: {},
  status: "stable",
  createdAt: "2026-11-29",
};

export default spec;
