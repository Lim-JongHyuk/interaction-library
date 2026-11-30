import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "peel-label",
  category: "interaction",
  name: "Peel Label",
  description: "라벨의 모서리가 접혀 뒷면과 아래 인쇄면이 나타납니다. 눌러서 펼친 상태를 유지할 수 있습니다.",
  tags: ["react-bits", "sticker", "paper", "peel"],
  trigger: "click",
  params: [
    { key: "text", label: "Stamp", control: "text", default: "FIELD NOTES" },
    { key: "accent", label: "Paper", control: "color", default: "#ffd268" },
    { key: "fold", label: "Peel depth (%)", control: "slider", min: 22, max: 64, step: 1, default: 48 },
  ],
  dependencies: [],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "모션 감소 설정에서는 움직임 없이 최종 상태를 표시합니다." },
  install: { registryPath: "r/interaction/peel-label.json" },
  credits: { inspiredBy: "React Bits · Sticker Peel", inspirationUrl: "https://reactbits.dev/animations/sticker-peel" },
  demo: {},
  status: "stable",
  createdAt: "2026-11-29",
};

export default spec;
