import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "magnetic-bookmark",
  category: "buttons",
  name: "Magnetic Bookmark",
  description: "포인터에 끌리는 북마크 버튼이 영역을 벗어나면 스프링처럼 제자리로 돌아옵니다.",
  tags: ["magnetic","bookmark","spring"],
  trigger: "hover",
  params: [
    { key: "strength", label: "Pull", control: "slider", min: 0.1, max: 0.7, step: 0.05, default: 0.35 },
    { key: "accent", label: "Bookmark ink", control: "color", default: "#ffe3a3" },
  ],
  dependencies: ["motion"],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "버튼 위치를 고정하며 클릭과 키보드로 북마크를 전환할 수 있습니다." },
  install: { registryPath: "r/buttons/magnetic-bookmark.json" },
  credits: { inspiredBy: "Motion Primitives · Magnetic", inspirationUrl: "https://motion-primitives.com/docs/magnetic" },
  demo: {},
  status: "stable",
  createdAt: "2026-11-29",
};

export default spec;
