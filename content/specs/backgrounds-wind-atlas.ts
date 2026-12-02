import type { MotionSpec } from "@/lib/spec";

const spec: MotionSpec = {
  slug: "wind-atlas",
  category: "backgrounds",
  name: "Wind Atlas",
  description: "두 소용돌이가 만드는 유선을 따라 바늘이 정렬되고, 포인터를 움직이면 흐름의 중심이 이동합니다.",
  tags: ["wind", "vector-field", "magnet", "shader"],
  trigger: "loop",
  triggerNote: "포인터를 가로질러 움직이면 소용돌이 사이에서 바늘의 방향이 달라집니다.",
  params: [
    { key: "accent", label: "Needle tips", control: "color", default: "#ffab70" },
    { key: "speed", label: "Speed", control: "slider", min: 0.2, max: 2, step: 0.1, default: 1 },
    { key: "scale", label: "Pattern scale", control: "slider", min: 0.5, max: 2, step: 0.05, default: 1 },
  ],
  dependencies: [],
  variants: ["react-ts-tw"],
  a11y: {
    reducedMotion: "자동 흐름과 포인터 반응을 멈추고 고정된 유선과 바늘을 표시합니다.",
  },
  install: { registryPath: "r/backgrounds/wind-atlas.json" },
  credits: { inspiredBy: "React Bits · Magnet Lines", inspirationUrl: "https://www.reactbits.dev/backgrounds/magnet-lines" },
  demo: {},
  status: "stable",
  createdAt: "2026-12-01",
};

export default spec;
