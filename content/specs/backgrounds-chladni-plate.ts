import type { MotionSpec } from "@/lib/spec";

const spec: MotionSpec = {
  slug: "chladni-plate",
  category: "backgrounds",
  name: "Chladni Plate",
  description: "진동판 위 두 정상파가 겹치면서 모래알이 진동이 약한 선을 따라 모이고 흩어집니다.",
  tags: ["chladni", "cymatics", "sand", "shader"],
  trigger: "loop",
  triggerNote: "속도와 무늬 배율을 조절해 진동 마디에 모이는 모래의 패턴을 살펴보세요.",
  params: [
    { key: "accent", label: "Sand color", control: "color", default: "#ffdb9a" },
    { key: "speed", label: "Speed", control: "slider", min: 0.2, max: 2, step: 0.1, default: 1 },
    { key: "scale", label: "Pattern scale", control: "slider", min: 0.5, max: 2, step: 0.05, default: 1 },
  ],
  dependencies: [],
  variants: ["react-ts-tw"],
  a11y: {
    reducedMotion: "진동과 포인터 변위를 멈추고 모래알이 맺힌 하나의 무늬를 유지합니다.",
  },
  install: { registryPath: "r/backgrounds/chladni-plate.json" },
  demo: {},
  status: "stable",
  createdAt: "2026-12-01",
};

export default spec;
