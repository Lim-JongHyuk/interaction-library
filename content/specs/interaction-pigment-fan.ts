import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "pigment-fan",
  category: "interaction",
  name: "Pigment Fan",
  description: "견본첩의 리벳을 중심으로 여섯 장의 색지가 펼쳐져 명도 단계를 보여줍니다.",
  tags: ["swatch","fan","palette"],
  trigger: "click",
  params: [
    { key: "text", label: "Text", control: "text", default: "Pigment" },
    { key: "accent", label: "Accent", control: "color", default: "#f09779" },
  ],
  dependencies: [],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "키보드로 조작할 수 있으며 모션 감소 설정에서는 전환 없이 상태를 표시합니다." },
  install: { registryPath: "r/interaction/pigment-fan.json" },
  credits: { inspiredBy: "React Bits", inspirationUrl: "https://reactbits.dev/c/micro" },
  demo: {},
  status: "stable",
  createdAt: "2026-11-30",
};

export default spec;
