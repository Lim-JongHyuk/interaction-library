import type { MotionSpec } from "@/lib/spec";

const spec: MotionSpec = {
  slug: "detent-dial",
  category: "forms",
  name: "Detent Dial",
  description: "눈금판을 돌리면 손잡이가 설정한 간격에 맞춰 멈추고 배합 비율을 백분율로 보여줍니다.",
  tags: ["knob", "rotary", "range", "audio"],
  trigger: "drag",
  triggerNote: "손잡이 둘레를 누르거나 돌려 보세요. 포커스한 뒤 방향키로도 한 눈금씩 조절할 수 있습니다.",
  params: [
    { key: "label", label: "Control label", control: "text", default: "Dry / Wet" },
    { key: "accent", label: "Indicator ink", control: "color", default: "#d9562b" },
    { key: "increment", label: "Step size", control: "select", options: ["1%", "5%", "10%"], default: "5%" },
  ],
  dependencies: [],
  variants: ["react-ts-tw"],
  a11y: {
    reducedMotion: "손잡이를 보간하지 않고 선택한 눈금과 백분율을 즉시 일치시킵니다.",
    notes: ["네이티브 범위 입력을 사용합니다. value, defaultValue, onValueChange로 0~100 값을 연결하고 name으로 폼에 포함할 수 있습니다."],
  },
  install: { registryPath: "r/forms/detent-dial.json" },
  credits: { inspiredBy: "React Bits · Elastic Slider", inspirationUrl: "https://www.reactbits.dev/components/elastic-slider" },
  demo: {},
  status: "stable",
  createdAt: "2026-12-01",
};

export default spec;
