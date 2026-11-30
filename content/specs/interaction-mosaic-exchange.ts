import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "mosaic-exchange",
  category: "interaction",
  name: "Mosaic Exchange",
  description: "두 색판 사이를 작은 타일들이 대각선으로 번지며 전환합니다.",
  tags: ["react-bits", "pixel", "tile", "transition"],
  trigger: "click",
  params: [
    { key: "columns", label: "Tile columns", control: "slider", min: 6, max: 24, step: 1, default: 16 },
    { key: "duration", label: "Wipe time (ms)", control: "slider", min: 200, max: 1200, step: 20, default: 640 },
    { key: "accent", label: "Second plate", control: "color", default: "#da8666" },
  ],
  dependencies: [],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "모션 감소 설정에서는 움직임 없이 최종 상태를 표시합니다." },
  install: { registryPath: "r/interaction/mosaic-exchange.json" },
  credits: { inspiredBy: "React Bits · Pixel Transition", inspirationUrl: "https://reactbits.dev/animations/pixel-transition" },
  demo: {},
  status: "stable",
  createdAt: "2026-11-29",
};

export default spec;
