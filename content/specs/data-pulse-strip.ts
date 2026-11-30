import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "pulse-strip",
  category: "data",
  name: "Pulse Strip",
  description: "심전도 파형의 봉우리를 짧은 형광 잔상이 반복해서 따라갑니다.",
  tags: ["ecg","waveform","monitor"],
  trigger: "loop",
  params: [
    { key: "accent", label: "Accent", control: "color", default: "#ff8e9c" },
    { key: "duration", label: "Cycle (s)", control: "slider", min: 1, max: 12, step: 0.5, default: 4 },
  ],
  dependencies: [],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "움직임을 멈추고 정지된 구도를 표시합니다." },
  install: { registryPath: "r/data/pulse-strip.json" },
  demo: {},
  status: "stable",
  createdAt: "2026-11-30",
};

export default spec;
