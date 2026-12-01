import type { MotionSpec } from "@/lib/spec";

const spec: MotionSpec = {
  slug: "rank-shift",
  category: "data",
  name: "Rank Shift",
  description: "두 시점 사이를 전환하면 항목이 새 순위로 이동하고 막대가 같은 눈금 위에서 길이를 바꿉니다.",
  tags: ["ranking", "comparison", "bar-chart", "layout"],
  trigger: "click",
  triggerNote: "Before와 After를 선택해 두 시점의 순위와 값을 비교하세요.",
  params: [
    { key: "title", label: "Title", control: "text", default: "Journeys by mode" },
    { key: "beforeLabel", label: "First period", control: "text", default: "Before" },
    { key: "afterLabel", label: "Second period", control: "text", default: "After" },
    { key: "accent", label: "Bar color", control: "color", default: "#b0e875" },
  ],
  dependencies: ["motion"],
  variants: ["react-ts-tw"],
  a11y: {
    reducedMotion: "모션 감소 설정에서는 순서와 막대 길이가 즉시 바뀝니다.",
    notes: ["series에 고유 id, label, 0 이상의 before와 after 값을 가진 항목을 전달할 수 있습니다."],
  },
  install: { registryPath: "r/data/rank-shift.json" },
  demo: {},
  status: "stable",
  createdAt: "2026-12-01",
};

export default spec;
