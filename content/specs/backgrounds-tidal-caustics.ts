import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "tidal-caustics",
  category: "backgrounds",
  name: "Tidal Caustics",
  description: "겹쳐 흐르는 물결 사이에서 빛이 모인 수면의 그물무늬가 일렁입니다.",
  tags: ["water","caustic","refraction"],
  trigger: "loop",
  params: [
    { key: "accent", label: "Accent", control: "color", default: "#54e4de" },
    { key: "speed", label: "Speed", control: "slider", min: 0.2, max: 2, step: 0.1, default: 1 },
    { key: "scale", label: "Scale", control: "slider", min: 0.5, max: 2, step: 0.1, default: 1 },
  ],
  dependencies: [],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "움직임을 멈추고 정지된 구도를 표시합니다." },
  install: { registryPath: "r/backgrounds/tidal-caustics.json" },
  credits: { inspiredBy: "React Bits", inspirationUrl: "https://reactbits.dev/c/backgrounds" },
  demo: {},
  status: "stable",
  createdAt: "2026-11-30",
};

export default spec;
