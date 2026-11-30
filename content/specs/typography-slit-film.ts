import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "slit-film",
  category: "typography",
  name: "Slit Film",
  description: "세로 슬릿을 통과하는 활자가 좁은 띠마다 시차를 두고 위아래로 굴절됩니다.",
  tags: ["lenticular","optical","slit"],
  trigger: "loop",
  params: [
    { key: "text", label: "Text", control: "text", default: "LENTI" },
    { key: "accent", label: "Accent", control: "color", default: "#ecb6da" },
    { key: "duration", label: "Duration (s)", control: "slider", min: 0.5, max: 10, step: 0.1, default: 5 },
  ],
  dependencies: [],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "모션 감소 설정에서는 완성된 글자를 표시합니다." },
  install: { registryPath: "r/typography/slit-film.json" },
  credits: { inspiredBy: "React Bits", inspirationUrl: "https://reactbits.dev/c/text-animations" },
  demo: {},
  status: "stable",
  createdAt: "2026-11-30",
};

export default spec;
