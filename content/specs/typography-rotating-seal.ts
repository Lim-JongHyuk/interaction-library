import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "rotating-seal",
  category: "typography",
  name: "Rotating Seal",
  description: "문구를 원형 경로에 배치해 인쇄물의 봉인처럼 회전시킵니다.",
  tags: ["stamp","circular-text","badge"],
  trigger: "loop",
  params: [
    { key: "text", label: "Inscription", control: "text", default: "ORBIT STUDIO  •  MOTION EDITION  •  " },
    { key: "period", label: "Revolution (s)", control: "slider", min: 4, max: 40, step: 1, default: 18 },
    { key: "accent", label: "Ink", control: "color", default: "#ffc591" },
  ],
  dependencies: [],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "회전 없이 원형 문구를 읽을 수 있습니다." },
  install: { registryPath: "r/typography/rotating-seal.json" },
  credits: { inspiredBy: "Magic UI · Spinning Text", inspirationUrl: "https://magicui.design/docs/components/spinning-text" },
  demo: {},
  status: "stable",
  createdAt: "2026-11-29",
};

export default spec;
