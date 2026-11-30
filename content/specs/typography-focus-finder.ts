import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "focus-finder",
  category: "typography",
  name: "Focus Finder",
  description: "단어 위에 포인터를 올리거나 포커스를 옮기면 초점 프레임이 해당 단어로 이동합니다.",
  tags: ["react-bits", "focus", "lens", "word"],
  trigger: "hover",
  params: [
    { key: "text", label: "Words", control: "text", default: "Beyond the frame" },
    { key: "blur", label: "Lens blur (px)", control: "slider", min: 0, max: 7, step: 0.5, default: 3 },
    { key: "accent", label: "Frame", control: "color", default: "#cbef7d" },
  ],
  dependencies: ["motion"],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "모션 감소 설정에서는 움직임 없이 최종 상태를 표시합니다." },
  install: { registryPath: "r/typography/focus-finder.json" },
  credits: { inspiredBy: "React Bits · True Focus", inspirationUrl: "https://reactbits.dev/text-animations/true-focus" },
  demo: {},
  status: "stable",
  createdAt: "2026-11-29",
};

export default spec;
