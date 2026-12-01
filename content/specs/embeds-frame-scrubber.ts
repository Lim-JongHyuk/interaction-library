import type { MotionSpec } from "@/lib/spec";

const spec: MotionSpec = {
  slug: "frame-scrubber",
  category: "embeds",
  name: "Frame Scrubber",
  description: "슬라이더로 이미지 시퀀스를 한 프레임씩 넘깁니다. 기본 데모는 두 원판이 겹치며 간섭무늬를 만듭니다.",
  tags: ["film", "scrub", "sequence", "frames"],
  trigger: "drag",
  triggerNote: "트랙을 드래그하거나 방향키로 한 프레임씩 이동하세요.",
  params: [
    { key: "title", label: "Caption", control: "text", default: "Disc study" },
    { key: "ink", label: "Disc ink", control: "color", default: "#2452b6" },
    { key: "frameCount", label: "Study frames", control: "slider", min: 2, max: 120, step: 1, default: 36 },
  ],
  dependencies: [],
  variants: ["react-ts-tw"],
  a11y: {
    reducedMotion: "자동 재생과 보간 없이 사용자가 선택한 프레임만 표시합니다.",
    notes: ["frames에 src와 alt를 가진 이미지 배열을 전달하면 해당 시퀀스를 표시합니다."],
  },
  install: { registryPath: "r/embeds/frame-scrubber.json" },
  demo: {},
  status: "stable",
  createdAt: "2026-12-01",
};

export default spec;
