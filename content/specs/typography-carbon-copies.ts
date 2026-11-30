import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "carbon-copies",
  category: "typography",
  name: "Carbon Copies",
  description: "겹친 여덟 장의 활자가 비스듬히 벌어지며 입체적인 단면을 드러냅니다.",
  tags: ["depth","extrusion","echo"],
  trigger: "loop",
  params: [
    { key: "text", label: "Text", control: "text", default: "Relief" },
    { key: "accent", label: "Accent", control: "color", default: "#bf9dfc" },
    { key: "duration", label: "Duration (s)", control: "slider", min: 0.5, max: 10, step: 0.1, default: 5 },
  ],
  dependencies: [],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "모션 감소 설정에서는 완성된 글자를 표시합니다." },
  install: { registryPath: "r/typography/carbon-copies.json" },
  credits: { inspiredBy: "React Bits", inspirationUrl: "https://reactbits.dev/c/text-animations" },
  demo: {},
  status: "stable",
  createdAt: "2026-11-30",
};

export default spec;
