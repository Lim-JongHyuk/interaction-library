import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "nib-trace",
  category: "typography",
  name: "Nib Trace",
  description: "글자 윤곽을 펜촉처럼 따라 그린 뒤 잉크가 안쪽을 채웁니다.",
  tags: ["outline","stroke","lettering"],
  trigger: "mount",
  params: [
    { key: "text", label: "Text", control: "text", default: "Trace" },
    { key: "accent", label: "Accent", control: "color", default: "#8bdbc8" },
    { key: "duration", label: "Duration (s)", control: "slider", min: 0.5, max: 10, step: 0.1, default: 1.8 },
  ],
  dependencies: [],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "모션 감소 설정에서는 완성된 글자를 표시합니다." },
  install: { registryPath: "r/typography/nib-trace.json" },
  credits: { inspiredBy: "React Bits", inspirationUrl: "https://reactbits.dev/c/text-animations" },
  demo: {},
  status: "stable",
  createdAt: "2026-11-30",
};

export default spec;
