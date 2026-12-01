import type { MotionSpec } from "@/lib/spec";

const spec: MotionSpec = {
  slug: "copy-ticket",
  category: "buttons",
  name: "Copy Ticket",
  description: "코드를 복사하면 티켓 오른쪽 절취선에서 작은 종잇조각이 떨어집니다.",
  tags: ["clipboard", "ticket", "feedback", "copy"],
  trigger: "click",
  triggerNote: "티켓을 클릭하거나 포커스한 뒤 Enter 또는 Space를 누르세요.",
  params: [
    { key: "text", label: "Clipboard text", control: "text", default: "ORBIT-027" },
    { key: "label", label: "Label", control: "text", default: "Access code" },
    { key: "paper", label: "Paper color", control: "color", default: "#f1c979" },
  ],
  dependencies: [],
  variants: ["react-ts-tw"],
  a11y: {
    reducedMotion: "모션 감소 설정에서는 종이 애니메이션을 생략하고 복사 결과를 알립니다.",
    notes: ["클립보드 권한이 없으면 직접 선택해 복사할 수 있는 입력란을 제공합니다."],
  },
  install: { registryPath: "r/buttons/copy-ticket.json" },
  demo: {},
  status: "stable",
  createdAt: "2026-12-01",
};

export default spec;
