import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "concertina-type",
  category: "typography",
  name: "Concertina Type",
  description: "가로로 나눈 글자 조각이 접힌 종이처럼 번갈아 밀려와 맞물립니다.",
  tags: ["fold","slice","headline"],
  trigger: "mount",
  params: [
    { key: "text", label: "Text", control: "text", default: "PLEAT" },
    { key: "accent", label: "Accent", control: "color", default: "#ffc489" },
    { key: "duration", label: "Duration (s)", control: "slider", min: 0.5, max: 10, step: 0.1, default: 1.8 },
  ],
  dependencies: [],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "모션 감소 설정에서는 완성된 글자를 표시합니다." },
  install: { registryPath: "r/typography/concertina-type.json" },
  credits: { inspiredBy: "React Bits", inspirationUrl: "https://reactbits.dev/c/text-animations" },
  demo: {},
  status: "stable",
  createdAt: "2026-11-30",
};

export default spec;
