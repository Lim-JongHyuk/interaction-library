import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "eclipse-switch",
  category: "forms",
  name: "Eclipse Switch",
  description: "스위치를 누르면 해가 달로 기울고 하늘의 별이 차례로 드러납니다.",
  tags: ["switch","eclipse","theme"],
  trigger: "click",
  params: [
    { key: "text", label: "Text", control: "text", default: "Night mode" },
    { key: "accent", label: "Accent", control: "color", default: "#97acf9" },
  ],
  dependencies: [],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "키보드로 조작할 수 있으며 모션 감소 설정에서는 전환 없이 상태를 표시합니다." },
  install: { registryPath: "r/forms/eclipse-switch.json" },
  credits: { inspiredBy: "React Bits", inspirationUrl: "https://reactbits.dev/c/micro" },
  demo: {},
  status: "stable",
  createdAt: "2026-11-30",
};

export default spec;
