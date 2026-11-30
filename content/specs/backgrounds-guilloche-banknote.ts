import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "guilloche-banknote",
  category: "backgrounds",
  name: "Guilloche Banknote",
  description: "두 겹의 타원 선각이 어긋나며 지폐의 미세한 간섭무늬를 만듭니다.",
  tags: ["engraving","moire","security"],
  trigger: "loop",
  params: [
    { key: "accent", label: "Accent", control: "color", default: "#99f5cb" },
    { key: "speed", label: "Speed", control: "slider", min: 0.2, max: 2, step: 0.1, default: 1 },
    { key: "scale", label: "Scale", control: "slider", min: 0.5, max: 2, step: 0.1, default: 1 },
  ],
  dependencies: [],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "움직임을 멈추고 정지된 구도를 표시합니다." },
  install: { registryPath: "r/backgrounds/guilloche-banknote.json" },
  credits: { inspiredBy: "React Bits", inspirationUrl: "https://reactbits.dev/c/backgrounds" },
  demo: {},
  status: "stable",
  createdAt: "2026-11-30",
};

export default spec;
