import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "polar-curtain",
  category: "backgrounds",
  name: "Polar Curtain",
  description: "여러 겹의 극광이 능선을 따라 드리워지고 포인터에 따라 휘어집니다.",
  tags: ["react-bits", "aurora", "night", "light"],
  trigger: "loop",
  params: [
    { key: "accent", label: "Palette", control: "color", default: "#50efb6" },
    { key: "speed", label: "Flow speed", control: "slider", min: 0.2, max: 2, step: 0.1, default: 1 },
    { key: "scale", label: "Field scale", control: "slider", min: 0.5, max: 2, step: 0.1, default: 1 },
  ],
  dependencies: [],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "모션 감소 설정에서는 움직임 없이 최종 상태를 표시합니다." },
  install: { registryPath: "r/backgrounds/polar-curtain.json" },
  credits: { inspiredBy: "React Bits · Aurora", inspirationUrl: "https://reactbits.dev/backgrounds/aurora" },
  demo: {},
  status: "stable",
  createdAt: "2026-11-29",
};

export default spec;
