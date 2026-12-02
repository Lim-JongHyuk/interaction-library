import type { MotionSpec } from "@/lib/spec";

const spec: MotionSpec = {
  slug: "slide-latch",
  category: "buttons",
  name: "Slide Latch",
  description: "손잡이를 끝까지 밀고 놓으면 작업을 확정하고, 중간에 놓으면 원위치로 돌아갑니다.",
  tags: ["confirm", "slide", "latch", "gesture"],
  trigger: "drag",
  triggerNote: "오른쪽으로 밀고 놓거나 버튼을 두 번 눌러 확정하세요. Escape로 취소하고 Replay로 다시 시작할 수 있습니다.",
  params: [
    { key: "label", label: "Action label", control: "text", default: "Slide to publish" },
    { key: "confirmedLabel", label: "Confirmed label", control: "text", default: "Published" },
    { key: "accent", label: "Handle color", control: "color", default: "#bcea89" },
    { key: "threshold", label: "Release threshold", control: "slider", min: 0.6, max: 0.95, step: 0.05, default: 0.85 },
  ],
  dependencies: [],
  variants: ["react-ts-tw"],
  a11y: {
    reducedMotion: "손잡이의 복귀 애니메이션을 생략하고 확인 결과를 텍스트로 즉시 표시합니다.",
    notes: ["클릭, 터치, Enter 또는 Space로 두 번 활성화해도 됩니다. 확정하면 onConfirm을 한 번 호출합니다."],
  },
  install: { registryPath: "r/buttons/slide-latch.json" },
  demo: {},
  status: "stable",
  createdAt: "2026-12-01",
};

export default spec;
