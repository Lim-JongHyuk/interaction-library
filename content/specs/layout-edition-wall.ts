import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "edition-wall",
  category: "layout",
  name: "Edition Wall",
  description: "크기가 다른 여섯 판화를 재배열하면 각 작품이 새 위치까지 이동합니다.",
  tags: ["react-bits", "masonry", "gallery", "reorder"],
  trigger: "click",
  params: [
    { key: "accent", label: "Print ink", control: "color", default: "#e6a37c" },
    { key: "gap", label: "Gutter (px)", control: "slider", min: 2, max: 14, step: 1, default: 6 },
  ],
  dependencies: ["motion"],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "모션 감소 설정에서는 움직임 없이 최종 상태를 표시합니다." },
  install: { registryPath: "r/layout/edition-wall.json" },
  credits: { inspiredBy: "React Bits · Masonry", inspirationUrl: "https://reactbits.dev/components/masonry" },
  demo: {},
  status: "stable",
  createdAt: "2026-11-29",
};

export default spec;
