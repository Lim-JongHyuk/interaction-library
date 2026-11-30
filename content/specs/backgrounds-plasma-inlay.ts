import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "plasma-inlay",
  category: "backgrounds",
  name: "Plasma Inlay",
  description: "어두운 바탕에 유체처럼 갈라지는 색 띠와 가는 발광 경계가 흐릅니다.",
  tags: ["react-bits", "plasma", "interference", "liquid"],
  trigger: "loop",
  params: [
    { key: "accent", label: "Palette", control: "color", default: "#ff855e" },
    { key: "speed", label: "Flow speed", control: "slider", min: 0.2, max: 2, step: 0.1, default: 1 },
    { key: "scale", label: "Field scale", control: "slider", min: 0.5, max: 2, step: 0.1, default: 1 },
  ],
  dependencies: [],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "모션 감소 설정에서는 움직임 없이 최종 상태를 표시합니다." },
  install: { registryPath: "r/backgrounds/plasma-inlay.json" },
  credits: { inspiredBy: "React Bits · Plasma", inspirationUrl: "https://reactbits.dev/backgrounds/plasma" },
  demo: {},
  status: "stable",
  createdAt: "2026-11-29",
};

export default spec;
