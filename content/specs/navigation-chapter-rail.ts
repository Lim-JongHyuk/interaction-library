import type { MotionSpec } from "@/lib/spec";

const spec: MotionSpec = {
  slug: "chapter-rail",
  category: "navigation",
  name: "Chapter Rail",
  description: "본문을 읽는 위치에 따라 목차의 현재 장과 진행선이 바뀌고, 장을 선택하면 해당 본문으로 이동합니다.",
  tags: ["scrollspy", "reader", "chapters", "progress"],
  trigger: "scroll",
  triggerNote: "오른쪽 본문을 스크롤하거나 왼쪽 목차에서 장을 선택하세요.",
  params: [
    { key: "title", label: "Reader title", control: "text", default: "Letterpress notes" },
    { key: "accent", label: "Reading marker", control: "color", default: "#d86c3c" },
    { key: "height", label: "Reading pane", control: "slider", min: 148, max: 320, step: 4, default: 184, unit: "px" },
  ],
  dependencies: [],
  variants: ["react-ts-tw"],
  a11y: {
    reducedMotion: "목차를 선택하면 부드러운 스크롤 없이 해당 장으로 즉시 이동합니다.",
    notes: ["chapters에 고유 id, title, body(ReactNode)를 전달할 수 있습니다. 본문에 포커스하면 키보드로도 스크롤할 수 있습니다."],
  },
  install: { registryPath: "r/navigation/chapter-rail.json" },
  demo: {},
  status: "stable",
  createdAt: "2026-12-01",
};

export default spec;
