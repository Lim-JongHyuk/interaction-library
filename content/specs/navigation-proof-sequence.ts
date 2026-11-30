import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "proof-sequence",
  category: "navigation",
  name: "Proof Sequence",
  description: "인쇄 공정의 세 단계를 오가면 진행선과 설명이 함께 전환됩니다.",
  tags: ["react-bits", "stepper", "workflow", "progress"],
  trigger: "click",
  params: [
    { key: "accent", label: "Indicator", control: "color", default: "#8ee2c3" },
    { key: "text", label: "Project", control: "text", default: "Print proof" },
  ],
  dependencies: [],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "모션 감소 설정에서는 움직임 없이 최종 상태를 표시합니다." },
  install: { registryPath: "r/navigation/proof-sequence.json" },
  credits: { inspiredBy: "React Bits · Stepper", inspirationUrl: "https://reactbits.dev/components/stepper" },
  demo: {},
  status: "stable",
  createdAt: "2026-11-29",
};

export default spec;
