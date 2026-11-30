import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "spark-stamp",
  category: "buttons",
  name: "Spark Stamp",
  description: "누른 위치에서 방사형 잉크 자국이 튀고 키보드 입력은 중앙에서 퍼집니다.",
  tags: ["react-bits", "spark", "burst", "press"],
  trigger: "click",
  params: [
    { key: "text", label: "Label", control: "text", default: "Imprint" },
    { key: "accent", label: "Spark ink", control: "color", default: "#ffb576" },
    { key: "rays", label: "Sparks", control: "slider", min: 6, max: 22, step: 1, default: 12 },
  ],
  dependencies: [],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "모션 감소 설정에서는 움직임 없이 최종 상태를 표시합니다." },
  install: { registryPath: "r/buttons/spark-stamp.json" },
  credits: { inspiredBy: "React Bits · Click Spark", inspirationUrl: "https://reactbits.dev/animations/click-spark" },
  demo: {},
  status: "stable",
  createdAt: "2026-11-29",
};

export default spec;
