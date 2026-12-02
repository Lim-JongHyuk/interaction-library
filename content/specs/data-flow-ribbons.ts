import type { MotionSpec } from "@/lib/spec";

const spec: MotionSpec = {
  slug: "flow-ribbons",
  category: "data",
  name: "Flow Ribbons",
  description: "출발지와 목적지를 잇는 띠의 두께로 이동량을 나타내며, 출발지를 고르면 목적지별 수치가 바뀝니다.",
  tags: ["sankey", "alluvial", "chart", "flows"],
  trigger: "click",
  triggerNote: "출발지를 누르면 해당 경로만 강조됩니다. 같은 출발지를 다시 누르면 전체 합계가 표시됩니다.",
  params: [
    { key: "title", label: "Chart title", control: "text", default: "Visitor paths" },
    { key: "sourceLabel", label: "Source heading", control: "text", default: "Arrival" },
    { key: "targetLabel", label: "Destination heading", control: "text", default: "Destination" },
    { key: "accent", label: "First ribbon", control: "color", default: "#a8d991" },
  ],
  dependencies: [],
  variants: ["react-ts-tw"],
  a11y: {
    reducedMotion: "이동하는 선과 투명도 전환을 생략하고 선택한 경로와 목적지별 수치를 표시합니다.",
    notes: ["flows에 from, to, 양수 value를 가진 항목을 전달하세요. 같은 출발지와 목적지의 값은 합산합니다."],
  },
  install: { registryPath: "r/data/flow-ribbons.json" },
  demo: {},
  status: "stable",
  createdAt: "2026-12-01",
};

export default spec;
