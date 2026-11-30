import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "pendulum-choir",
  category: "data",
  name: "Pendulum Choir",
  description: "길이가 다른 추 열세 개가 위상차를 만들며 한 줄에서 부채꼴로 퍼집니다.",
  tags: ["pendulum","phase","wave"],
  trigger: "loop",
  params: [
    { key: "accent", label: "Accent", control: "color", default: "#e9b57b" },
    { key: "duration", label: "Cycle (s)", control: "slider", min: 1, max: 12, step: 0.5, default: 4 },
  ],
  dependencies: [],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "움직임을 멈추고 정지된 구도를 표시합니다." },
  install: { registryPath: "r/data/pendulum-choir.json" },
  demo: {},
  status: "stable",
  createdAt: "2026-11-30",
};

export default spec;
