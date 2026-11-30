import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "kiln-tiles",
  category: "backgrounds",
  name: "Kiln Tiles",
  description: "엇갈린 타일마다 유약의 광택이 서로 다른 각도로 움직입니다.",
  tags: ["ceramic","tile","tessellation"],
  trigger: "loop",
  params: [
    { key: "accent", label: "Accent", control: "color", default: "#fb926e" },
    { key: "speed", label: "Speed", control: "slider", min: 0.2, max: 2, step: 0.1, default: 1 },
    { key: "scale", label: "Scale", control: "slider", min: 0.5, max: 2, step: 0.1, default: 1 },
  ],
  dependencies: [],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "움직임을 멈추고 정지된 구도를 표시합니다." },
  install: { registryPath: "r/backgrounds/kiln-tiles.json" },
  credits: { inspiredBy: "React Bits", inspirationUrl: "https://reactbits.dev/c/backgrounds" },
  demo: {},
  status: "stable",
  createdAt: "2026-11-30",
};

export default spec;
