import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "tension-fader",
  category: "forms",
  name: "Tension Fader",
  description: "눈금 끝을 지나 드래그하면 트랙이 탄성처럼 늘어났다가 제자리로 돌아옵니다.",
  tags: ["react-bits", "range", "slider", "elastic"],
  trigger: "drag",
  params: [
    { key: "accent", label: "Track", control: "color", default: "#b9b0ff" },
    { key: "text", label: "Channel", control: "text", default: "Gain" },
  ],
  dependencies: [],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "모션 감소 설정에서는 움직임 없이 최종 상태를 표시합니다." },
  install: { registryPath: "r/forms/tension-fader.json" },
  credits: { inspiredBy: "React Bits · Elastic Slider", inspirationUrl: "https://reactbits.dev/components/elastic-slider" },
  demo: {},
  status: "stable",
  createdAt: "2026-11-29",
};

export default spec;
