import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "survey-sight",
  category: "interaction",
  name: "Survey Sight",
  description: "지도 위의 십자선을 움직여 지점의 좌표를 읽습니다. 방향키로도 이동할 수 있습니다.",
  tags: ["react-bits", "crosshair", "map", "coordinates"],
  trigger: "hover",
  params: [
    { key: "accent", label: "Sight color", control: "color", default: "#e1ff9c" },
    { key: "interval", label: "Grid pitch", control: "slider", min: 12, max: 48, step: 2, default: 24 },
  ],
  dependencies: [],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "모션 감소 설정에서는 움직임 없이 최종 상태를 표시합니다." },
  install: { registryPath: "r/interaction/survey-sight.json" },
  credits: { inspiredBy: "React Bits · Crosshair", inspirationUrl: "https://reactbits.dev/animations/crosshair" },
  demo: {},
  status: "stable",
  createdAt: "2026-11-29",
};

export default spec;
