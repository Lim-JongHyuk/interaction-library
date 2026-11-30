import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "louver-print",
  category: "interaction",
  name: "Louver Print",
  description: "손잡이를 밀면 세로 날개가 차례로 돌아가면서 두 기하학 포스터가 교차합니다.",
  tags: ["lenticular","poster","shutters"],
  trigger: "drag",
  params: [
    { key: "text", label: "Text", control: "text", default: "Print angle" },
    { key: "accent", label: "Accent", control: "color", default: "#81d9ce" },
  ],
  dependencies: [],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "키보드로 조작할 수 있으며 모션 감소 설정에서는 전환 없이 상태를 표시합니다." },
  install: { registryPath: "r/interaction/louver-print.json" },
  credits: { inspiredBy: "React Bits", inspirationUrl: "https://reactbits.dev/c/micro" },
  demo: {},
  status: "stable",
  createdAt: "2026-11-30",
};

export default spec;
