import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "cascade-spectrum",
  category: "data",
  name: "Cascade Spectrum",
  description: "깊이 방향으로 쌓인 스펙트럼의 봉우리가 시간차를 두고 솟아오릅니다.",
  tags: ["waterfall","frequency","spectrum"],
  trigger: "loop",
  params: [
    { key: "accent", label: "Accent", control: "color", default: "#c4a0ff" },
    { key: "duration", label: "Cycle (s)", control: "slider", min: 1, max: 12, step: 0.5, default: 4 },
  ],
  dependencies: [],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "움직임을 멈추고 정지된 구도를 표시합니다." },
  install: { registryPath: "r/data/cascade-spectrum.json" },
  demo: {},
  status: "stable",
  createdAt: "2026-11-30",
};

export default spec;
