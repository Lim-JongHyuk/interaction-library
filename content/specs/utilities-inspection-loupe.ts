import type { MotionSpec } from "@/lib/spec";

const spec: MotionSpec = {
  slug: "inspection-loupe",
  category: "utilities",
  name: "Inspection Loupe",
  description: "판화 위로 확대경을 옮기면 렌즈 안에서만 같은 지점의 세밀한 선이 확대됩니다.",
  tags: ["magnifier", "lens", "image", "zoom"],
  trigger: "hover",
  triggerNote: "포인터나 터치로 검사할 곳을 짚으세요. 방향키로 이동하고 Shift를 누르면 더 크게 이동합니다.",
  params: [
    { key: "magnification", label: "Magnification", control: "slider", min: 1.2, max: 5, step: 0.1, default: 2.6, unit: "×" },
    { key: "radius", label: "Lens radius", control: "slider", min: 24, max: 76, step: 1, default: 49 },
    { key: "rim", label: "Bezel color", control: "color", default: "#cf6543" },
  ],
  dependencies: [],
  variants: ["react-ts-tw"],
  a11y: {
    reducedMotion: "잔상이나 자동 이동 없이 입력한 위치의 확대 결과를 즉시 표시합니다.",
    notes: ["자체 이미지는 src와 alt로 전달할 수 있습니다. Home 키로 렌즈를 처음 위치로 되돌립니다."],
  },
  install: { registryPath: "r/utilities/inspection-loupe.json" },
  demo: {},
  status: "stable",
  createdAt: "2026-12-01",
};

export default spec;
