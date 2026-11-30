import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "shear-print",
  category: "interaction",
  name: "Shear Print",
  description: "포인터를 움직이면 풍경 판화의 가로 조각이 속도에 따라 어긋난 뒤 원래 형태로 돌아옵니다.",
  tags: ["react-bits", "decay", "distortion", "print"],
  trigger: "hover",
  params: [
    { key: "text", label: "Caption", control: "text", default: "LOW TIDE" },
    { key: "accent", label: "Sky", control: "color", default: "#eab38a" },
    { key: "strength", label: "Shear", control: "slider", min: 0.2, max: 2, step: 0.1, default: 1 },
  ],
  dependencies: [],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "모션 감소 설정에서는 움직임 없이 최종 상태를 표시합니다." },
  install: { registryPath: "r/interaction/shear-print.json" },
  credits: { inspiredBy: "React Bits · Decay Card", inspirationUrl: "https://reactbits.dev/components/decay-card" },
  demo: {},
  status: "stable",
  createdAt: "2026-11-29",
};

export default spec;
