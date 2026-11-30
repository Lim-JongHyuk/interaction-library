import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "contour-atlas",
  category: "backgrounds",
  name: "Contour Atlas",
  description: "지형의 봉우리와 골짜기 주위로 등고선이 흐르며 높이에 따라 잉크색이 바뀝니다.",
  tags: ["react-bits", "topography", "isolines", "terrain"],
  trigger: "loop",
  params: [
    { key: "accent", label: "Palette", control: "color", default: "#f2ca79" },
    { key: "speed", label: "Flow speed", control: "slider", min: 0.2, max: 2, step: 0.1, default: 1 },
    { key: "scale", label: "Field scale", control: "slider", min: 0.5, max: 2, step: 0.1, default: 1 },
  ],
  dependencies: [],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "모션 감소 설정에서는 움직임 없이 최종 상태를 표시합니다." },
  install: { registryPath: "r/backgrounds/contour-atlas.json" },
  credits: { inspiredBy: "React Bits · Threads", inspirationUrl: "https://reactbits.dev/backgrounds/threads" },
  demo: {},
  status: "stable",
  createdAt: "2026-11-29",
};

export default spec;
