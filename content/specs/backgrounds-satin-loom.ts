import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "satin-loom",
  category: "backgrounds",
  name: "Satin Loom",
  description: "빛을 받는 직물의 접힘과 미세한 직조 결이 천천히 방향을 바꿉니다.",
  tags: ["react-bits", "fabric", "satin", "fold"],
  trigger: "loop",
  params: [
    { key: "accent", label: "Palette", control: "color", default: "#d9a6da" },
    { key: "speed", label: "Flow speed", control: "slider", min: 0.2, max: 2, step: 0.1, default: 1 },
    { key: "scale", label: "Field scale", control: "slider", min: 0.5, max: 2, step: 0.1, default: 1 },
  ],
  dependencies: [],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "모션 감소 설정에서는 움직임 없이 최종 상태를 표시합니다." },
  install: { registryPath: "r/backgrounds/satin-loom.json" },
  credits: { inspiredBy: "React Bits · Silk", inspirationUrl: "https://reactbits.dev/backgrounds/silk" },
  demo: {},
  status: "stable",
  createdAt: "2026-11-29",
};

export default spec;
