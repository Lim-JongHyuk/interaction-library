import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "phase-portrait",
  category: "data",
  name: "Phase Portrait",
  description: "두 주파수의 위상차를 폐곡선으로 그리고 밝은 신호가 궤적을 따라 흐릅니다.",
  tags: ["oscilloscope","lissajous","phase"],
  trigger: "loop",
  params: [
    { key: "accent", label: "Accent", control: "color", default: "#8bf5cb" },
    { key: "duration", label: "Cycle (s)", control: "slider", min: 1, max: 12, step: 0.5, default: 4 },
  ],
  dependencies: [],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "움직임을 멈추고 정지된 구도를 표시합니다." },
  install: { registryPath: "r/data/phase-portrait.json" },
  demo: {},
  status: "stable",
  createdAt: "2026-11-30",
};

export default spec;
