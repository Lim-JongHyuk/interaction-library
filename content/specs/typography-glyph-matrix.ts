import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "glyph-matrix",
  category: "typography",
  name: "Glyph Matrix",
  description: "문자의 실제 윤곽을 ASCII 명암으로 샘플링해 터미널 화면처럼 파동을 만듭니다.",
  tags: ["react-bits", "ascii", "glyph", "matrix"],
  trigger: "loop",
  params: [
    { key: "text", label: "Inscription", control: "text", default: "WAVE" },
    { key: "accent", label: "Phosphor", control: "color", default: "#a6efbc" },
    { key: "period", label: "Scan period (s)", control: "slider", min: 1, max: 8, step: 0.25, default: 3 },
  ],
  dependencies: [],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "모션 감소 설정에서는 움직임 없이 최종 상태를 표시합니다." },
  install: { registryPath: "r/typography/glyph-matrix.json" },
  credits: { inspiredBy: "React Bits · Ascii Text", inspirationUrl: "https://reactbits.dev/text-animations/ascii-text" },
  demo: {},
  status: "stable",
  createdAt: "2026-11-29",
};

export default spec;
