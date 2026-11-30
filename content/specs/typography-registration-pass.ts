import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "registration-pass",
  category: "typography",
  name: "Registration Pass",
  description: "엇나간 두 판의 인쇄색이 정합 표시 안에서 본문 활자와 포개집니다.",
  tags: ["print","register","overprint"],
  trigger: "mount",
  params: [
    { key: "text", label: "Text", control: "text", default: "PROOF" },
    { key: "accent", label: "Accent", control: "color", default: "#f77e69" },
    { key: "duration", label: "Duration (s)", control: "slider", min: 0.5, max: 10, step: 0.1, default: 1.8 },
  ],
  dependencies: [],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "모션 감소 설정에서는 완성된 글자를 표시합니다." },
  install: { registryPath: "r/typography/registration-pass.json" },
  credits: { inspiredBy: "React Bits", inspirationUrl: "https://reactbits.dev/c/text-animations" },
  demo: {},
  status: "stable",
  createdAt: "2026-11-30",
};

export default spec;
