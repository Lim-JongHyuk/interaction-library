import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "touch-ripple",
  category: "buttons",
  name: "Touch Ripple",
  description: "누른 지점에서 파문이 퍼지고, 키보드로 누르면 중앙에서 시작합니다.",
  tags: ["button","touch","feedback"],
  trigger: "click",
  params: [
    { key: "text", label: "Button label", control: "text", default: "Send pulse" },
    { key: "duration", label: "Ripple time (ms)", control: "slider", min: 250, max: 1600, step: 50, default: 850 },
    { key: "accent", label: "Ripple color", control: "color", default: "#adf3ff" },
  ],
  dependencies: [],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "파문 확대를 생략하고 버튼의 기본 눌림 상태를 유지합니다." },
  install: { registryPath: "r/buttons/touch-ripple.json" },
  credits: { inspiredBy: "Magic UI · Ripple Button", inspirationUrl: "https://magicui.design/docs/components/ripple-button" },
  demo: {},
  status: "stable",
  createdAt: "2026-11-29",
};

export default spec;
