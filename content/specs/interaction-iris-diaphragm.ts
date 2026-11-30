import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "iris-diaphragm",
  category: "interaction",
  name: "Iris Diaphragm",
  description: "슬라이더를 움직이면 여덟 장의 조리개 날이 회전하며 개구부를 조절합니다.",
  tags: ["aperture","camera","optical"],
  trigger: "drag",
  params: [
    { key: "text", label: "Text", control: "text", default: "Aperture" },
    { key: "accent", label: "Accent", control: "color", default: "#dfc28f" },
  ],
  dependencies: [],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "키보드로 조작할 수 있으며 모션 감소 설정에서는 전환 없이 상태를 표시합니다." },
  install: { registryPath: "r/interaction/iris-diaphragm.json" },
  credits: { inspiredBy: "React Bits", inspirationUrl: "https://reactbits.dev/c/micro" },
  demo: {},
  status: "stable",
  createdAt: "2026-11-30",
};

export default spec;
