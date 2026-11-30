import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "foil-impression",
  category: "typography",
  name: "Foil Impression",
  description: "굵은 활자 안에서 여러 겹의 금속 반사 띠가 서로 다른 방향으로 미끄러집니다.",
  tags: ["react-bits", "foil", "chrome", "lettering"],
  trigger: "loop",
  params: [
    { key: "text", label: "Wordmark", control: "text", default: "ALLOY" },
    { key: "accent", label: "Alloy", control: "color", default: "#cfb1ed" },
    { key: "period", label: "Polish cycle (s)", control: "slider", min: 2, max: 14, step: 1, default: 6 },
  ],
  dependencies: [],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "모션 감소 설정에서는 움직임 없이 최종 상태를 표시합니다." },
  install: { registryPath: "r/typography/foil-impression.json" },
  credits: { inspiredBy: "React Bits · Metallic Paint", inspirationUrl: "https://reactbits.dev/animations/metallic-paint" },
  demo: {},
  status: "stable",
  createdAt: "2026-11-29",
};

export default spec;
