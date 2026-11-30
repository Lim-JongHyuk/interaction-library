import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "arc-frame",
  category: "layout",
  name: "Arc Frame",
  description: "겹겹의 불규칙한 전류가 카드 테두리를 따라 순환합니다.",
  tags: ["react-bits", "electric", "border", "current"],
  trigger: "loop",
  params: [
    { key: "text", label: "Card title", control: "text", default: "High voltage" },
    { key: "accent", label: "Voltage", control: "color", default: "#a8a3ff" },
    { key: "period", label: "Surge period (s)", control: "slider", min: 0.8, max: 6, step: 0.2, default: 2.4 },
  ],
  dependencies: [],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "모션 감소 설정에서는 움직임 없이 최종 상태를 표시합니다." },
  install: { registryPath: "r/layout/arc-frame.json" },
  credits: { inspiredBy: "React Bits · Electric Border", inspirationUrl: "https://reactbits.dev/animations/electric-border" },
  demo: {},
  status: "stable",
  createdAt: "2026-11-29",
};

export default spec;
