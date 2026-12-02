import type { MotionSpec } from "@/lib/spec";

const spec: MotionSpec = {
  slug: "print-lightbox",
  category: "cms",
  name: "Print Lightbox",
  description: "작은 판화를 선택하면 그 자리에서 확대 보기가 열리고, 좌우로 다른 작품을 넘길 수 있습니다.",
  tags: ["lightbox", "gallery", "artwork", "dialog"],
  trigger: "click",
  triggerNote: "작품을 선택한 뒤 방향키로 넘기세요. Escape를 누르면 원래 썸네일로 돌아갑니다.",
  params: [
    { key: "title", label: "Gallery title", control: "text", default: "Surface proofs" },
    { key: "columns", label: "Columns", control: "slider", min: 1, max: 4, step: 1, default: 3 },
    { key: "duration", label: "Open and slide duration", control: "slider", min: 100, max: 700, step: 25, default: 300, unit: "ms" },
  ],
  dependencies: [],
  variants: ["react-ts-tw"],
  a11y: {
    reducedMotion: "확대와 가로 이동을 생략하고 선택한 작품을 바로 표시합니다.",
    notes: ["items에 고유 id와 title, 이미지 src와 alt를 전달할 수 있습니다. 대화상자가 닫히면 처음 선택한 버튼으로 포커스가 돌아갑니다."],
  },
  install: { registryPath: "r/cms/print-lightbox.json" },
  credits: { inspiredBy: "React Bits · Masonry", inspirationUrl: "https://www.reactbits.dev/components/masonry" },
  demo: {},
  status: "stable",
  createdAt: "2026-12-01",
};

export default spec;
