import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "sweep-scope",
  category: "data",
  name: "Sweep Scope",
  description: "레이더의 부채꼴 잔광이 동심원을 훑고 방위선 위에 표적이 나타납니다.",
  tags: ["radar","phosphor","sweep"],
  trigger: "loop",
  params: [
    { key: "accent", label: "Accent", control: "color", default: "#a3ebb9" },
    { key: "duration", label: "Cycle (s)", control: "slider", min: 1, max: 12, step: 0.5, default: 4 },
  ],
  dependencies: [],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "움직임을 멈추고 정지된 구도를 표시합니다." },
  install: { registryPath: "r/data/sweep-scope.json" },
  demo: {},
  status: "stable",
  createdAt: "2026-11-30",
};

export default spec;
