import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "vinyl-groove",
  category: "backgrounds",
  name: "Vinyl Groove",
  description: "검은 레코드의 나선 홈을 두 갈래 반사광이 천천히 가로지릅니다.",
  tags: ["vinyl","record","anisotropic"],
  trigger: "loop",
  params: [
    { key: "accent", label: "Accent", control: "color", default: "#b1bcf6" },
    { key: "speed", label: "Speed", control: "slider", min: 0.2, max: 2, step: 0.1, default: 1 },
    { key: "scale", label: "Scale", control: "slider", min: 0.5, max: 2, step: 0.1, default: 1 },
  ],
  dependencies: [],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "움직임을 멈추고 정지된 구도를 표시합니다." },
  install: { registryPath: "r/backgrounds/vinyl-groove.json" },
  credits: { inspiredBy: "React Bits", inspirationUrl: "https://reactbits.dev/c/backgrounds" },
  demo: {},
  status: "stable",
  createdAt: "2026-11-30",
};

export default spec;
