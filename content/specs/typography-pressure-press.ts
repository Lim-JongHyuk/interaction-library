import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "pressure-press",
  category: "typography",
  name: "Pressure Press",
  description: "포인터 아래의 활자가 넓어지고 주변 글자가 압축돼 조판의 무게가 이동합니다.",
  tags: ["react-bits", "type", "pressure", "stretch"],
  trigger: "hover",
  params: [
    { key: "text", label: "Headline", control: "text", default: "PRESS" },
    { key: "force", label: "Pressure", control: "slider", min: 0.2, max: 1, step: 0.05, default: 0.7 },
    { key: "accent", label: "Ink", control: "color", default: "#ffb27c" },
  ],
  dependencies: [],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "모션 감소 설정에서는 움직임 없이 최종 상태를 표시합니다." },
  install: { registryPath: "r/typography/pressure-press.json" },
  credits: { inspiredBy: "React Bits · Text Pressure", inspirationUrl: "https://reactbits.dev/text-animations/text-pressure" },
  demo: {},
  status: "stable",
  createdAt: "2026-11-29",
};

export default spec;
