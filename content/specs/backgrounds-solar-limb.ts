import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "solar-limb",
  category: "backgrounds",
  name: "Solar Limb",
  description: "어두운 원반 뒤에서 코로나가 솟고 가장자리를 따라 빛이 번집니다.",
  tags: ["eclipse","corona","solar"],
  trigger: "loop",
  params: [
    { key: "accent", label: "Accent", control: "color", default: "#ff9955" },
    { key: "speed", label: "Speed", control: "slider", min: 0.2, max: 2, step: 0.1, default: 1 },
    { key: "scale", label: "Scale", control: "slider", min: 0.5, max: 2, step: 0.1, default: 1 },
  ],
  dependencies: [],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "움직임을 멈추고 정지된 구도를 표시합니다." },
  install: { registryPath: "r/backgrounds/solar-limb.json" },
  credits: { inspiredBy: "React Bits", inspirationUrl: "https://reactbits.dev/c/backgrounds" },
  demo: {},
  status: "stable",
  createdAt: "2026-11-30",
};

export default spec;
