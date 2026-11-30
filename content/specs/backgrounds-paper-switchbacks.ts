import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "paper-switchbacks",
  category: "backgrounds",
  name: "Paper Switchbacks",
  description: "자른 종이를 포갠 듯한 능선 사이로 그림자가 층마다 다른 속도로 흐릅니다.",
  tags: ["paper","relief","landscape"],
  trigger: "loop",
  params: [
    { key: "accent", label: "Accent", control: "color", default: "#e4b78a" },
    { key: "speed", label: "Speed", control: "slider", min: 0.2, max: 2, step: 0.1, default: 1 },
    { key: "scale", label: "Scale", control: "slider", min: 0.5, max: 2, step: 0.1, default: 1 },
  ],
  dependencies: [],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "움직임을 멈추고 정지된 구도를 표시합니다." },
  install: { registryPath: "r/backgrounds/paper-switchbacks.json" },
  credits: { inspiredBy: "React Bits", inspirationUrl: "https://reactbits.dev/c/backgrounds" },
  demo: {},
  status: "stable",
  createdAt: "2026-11-30",
};

export default spec;
