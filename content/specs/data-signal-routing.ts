import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "signal-routing",
  category: "data",
  name: "Signal Routing",
  description: "세 입력에서 나온 빛의 펄스가 곡선을 따라 중앙 허브로 모입니다.",
  tags: ["flow","connections","signal"],
  trigger: "loop",
  params: [
    { key: "duration", label: "Pulse interval (s)", control: "slider", min: 1, max: 8, step: 0.5, default: 3 },
    { key: "accent", label: "Signal color", control: "color", default: "#7dd3fc" },
    { key: "reverse", label: "Reverse flow", control: "toggle", default: false },
  ],
  dependencies: [],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "펄스의 이동을 멈추고 입력과 허브 사이의 연결을 유지합니다." },
  install: { registryPath: "r/data/signal-routing.json" },
  credits: { inspiredBy: "Magic UI · Animated Beam", inspirationUrl: "https://magicui.design/docs/components/animated-beam" },
  demo: {},
  status: "stable",
  createdAt: "2026-11-29",
};

export default spec;
