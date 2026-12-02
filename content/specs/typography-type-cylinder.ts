import type { MotionSpec } from "@/lib/spec";

const spec: MotionSpec = {
  slug: "type-cylinder",
  category: "typography",
  name: "Type Cylinder",
  description: "같은 단어를 원통의 열두 면에 인쇄해, 드럼이 돌 때마다 글자와 별색 띠가 차례로 보입니다.",
  tags: ["type", "3d", "drum", "loop"],
  trigger: "loop",
  triggerNote: "글자, 회전 시간, 방향을 바꿔 원통의 인상을 조절하세요.",
  params: [
    { key: "text", label: "Wordmark", control: "text", default: "ROTARY" },
    { key: "accent", label: "Spot ink", control: "color", default: "#f26b48" },
    { key: "duration", label: "Full turn", control: "slider", min: 4, max: 32, step: 1, default: 14, unit: "s" },
    { key: "reverse", label: "Reverse rotation", control: "toggle", default: false },
  ],
  dependencies: ["motion"],
  variants: ["react-ts-tw"],
  a11y: {
    reducedMotion: "회전하지 않는 원통을 표시하며 스크린 리더에는 단어를 한 번만 전달합니다.",
  },
  install: { registryPath: "r/typography/type-cylinder.json" },
  credits: { inspiredBy: "React Bits · Curved Loop", inspirationUrl: "https://www.reactbits.dev/text-animations/curved-loop" },
  demo: {},
  status: "stable",
  createdAt: "2026-12-01",
};

export default spec;
