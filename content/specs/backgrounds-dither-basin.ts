import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "dither-basin",
  category: "backgrounds",
  name: "Dither Basin",
  description: "밝기를 네 단계로 나눈 파동이 바둑판 디더 패턴을 따라 흘러갑니다.",
  tags: ["react-bits", "dither", "bayer", "pixel"],
  trigger: "loop",
  params: [
    { key: "accent", label: "Palette", control: "color", default: "#b6df85" },
    { key: "speed", label: "Flow speed", control: "slider", min: 0.2, max: 2, step: 0.1, default: 1 },
    { key: "scale", label: "Field scale", control: "slider", min: 0.5, max: 2, step: 0.1, default: 1 },
  ],
  dependencies: [],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "모션 감소 설정에서는 움직임 없이 최종 상태를 표시합니다." },
  install: { registryPath: "r/backgrounds/dither-basin.json" },
  credits: { inspiredBy: "React Bits · Dither", inspirationUrl: "https://reactbits.dev/backgrounds/dither" },
  demo: {},
  status: "stable",
  createdAt: "2026-11-29",
};

export default spec;
