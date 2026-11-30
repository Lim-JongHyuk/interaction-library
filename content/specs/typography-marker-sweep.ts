import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "marker-sweep",
  category: "typography",
  name: "Marker Sweep",
  description: "붓끝이 지나간 듯한 불규칙한 형광펜 획이 문구 뒤를 채웁니다.",
  tags: ["highlight","marker","annotation"],
  trigger: "mount",
  params: [
    { key: "text", label: "Phrase", control: "text", default: "Make it move." },
    { key: "duration", label: "Draw time (s)", control: "slider", min: 0.2, max: 3, step: 0.1, default: 1.1 },
    { key: "accent", label: "Marker ink", control: "color", default: "#d6f488" },
  ],
  dependencies: [],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "문구와 완성된 강조 획을 즉시 표시합니다." },
  install: { registryPath: "r/typography/marker-sweep.json" },
  credits: { inspiredBy: "Magic UI · Text Highlighter", inspirationUrl: "https://magicui.design/docs/components/highlighter" },
  demo: {},
  status: "stable",
  createdAt: "2026-11-29",
};

export default spec;
