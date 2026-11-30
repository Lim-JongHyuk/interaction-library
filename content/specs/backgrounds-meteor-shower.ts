import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "meteor-shower",
  category: "backgrounds",
  name: "Meteor Shower",
  description: "남색 하늘에 길이가 다른 유성 꼬리가 비스듬히 흐릅니다.",
  tags: ["meteor","sky","streaks"],
  trigger: "loop",
  params: [
    { key: "count", label: "Meteors", control: "slider", min: 3, max: 24, step: 1, default: 12 },
    { key: "duration", label: "Crossing time (s)", control: "slider", min: 1, max: 10, step: 0.5, default: 4 },
    { key: "accent", label: "Trail", control: "color", default: "#8edcff" },
  ],
  dependencies: [],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "유성의 위치를 고정해 별과 꼬리가 정지된 밤하늘을 표시합니다." },
  install: { registryPath: "r/backgrounds/meteor-shower.json" },
  credits: { inspiredBy: "Magic UI · Meteors", inspirationUrl: "https://magicui.design/docs/components/meteors" },
  demo: {},
  status: "stable",
  createdAt: "2026-11-29",
};

export default spec;
