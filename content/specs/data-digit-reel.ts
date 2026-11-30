import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "digit-reel",
  category: "data",
  name: "Digit Reel",
  description: "각 자릿수의 세로 릴이 독립적으로 이동해 목표 숫자에 맞춰집니다.",
  tags: ["odometer","digits","rolling"],
  trigger: "mount",
  params: [
    { key: "value", label: "Reading", control: "slider", min: 0, max: 9999, step: 1, default: 247 },
    { key: "digits", label: "Minimum digits", control: "slider", min: 1, max: 6, step: 1, default: 4 },
    { key: "duration", label: "Roll time (s)", control: "slider", min: 0.1, max: 2, step: 0.1, default: 0.8 },
  ],
  dependencies: [],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "릴을 즉시 목표 위치로 옮기고 현재 값을 하나의 숫자로 읽습니다." },
  install: { registryPath: "r/data/digit-reel.json" },
  credits: { inspiredBy: "Motion Primitives · Sliding Number", inspirationUrl: "https://motion-primitives.com/docs/sliding-number" },
  demo: {},
  status: "stable",
  createdAt: "2026-11-29",
};

export default spec;
