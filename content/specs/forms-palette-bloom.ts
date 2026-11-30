import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "palette-bloom",
  category: "forms",
  name: "Palette Bloom",
  description: "팔레트 버튼을 열면 색상 견본이 반원으로 펼쳐지고 선택한 잉크가 중앙에 반영됩니다.",
  tags: ["react-bits", "palette", "radial", "picker"],
  trigger: "click",
  params: [
    { key: "text", label: "Palette label", control: "text", default: "Ink palette" },
    { key: "radius", label: "Bloom radius", control: "slider", min: 48, max: 78, step: 1, default: 68 },
  ],
  dependencies: [],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "모션 감소 설정에서는 움직임 없이 최종 상태를 표시합니다." },
  install: { registryPath: "r/forms/palette-bloom.json" },
  credits: { inspiredBy: "React Bits · Bubble Menu", inspirationUrl: "https://reactbits.dev/components/bubble-menu" },
  demo: {},
  status: "stable",
  createdAt: "2026-11-29",
};

export default spec;
