import type { MotionSpec } from "@/lib/spec";

export const spec: MotionSpec = {
  slug: "archive-pocket",
  category: "layout",
  name: "Archive Pocket",
  description: "폴더의 앞면이 열리고 세 장의 색인이 부채꼴로 펼쳐집니다.",
  tags: ["react-bits", "folder", "archive", "paper"],
  trigger: "click",
  params: [
    { key: "text", label: "Folder name", control: "text", default: "Specimens" },
    { key: "accent", label: "Folder stock", control: "color", default: "#edac61" },
    { key: "spread", label: "Fan angle", control: "slider", min: 8, max: 26, step: 1, default: 15 },
  ],
  dependencies: [],
  variants: ["react-ts-tw"],
  a11y: { reducedMotion: "모션 감소 설정에서는 움직임 없이 최종 상태를 표시합니다." },
  install: { registryPath: "r/layout/archive-pocket.json" },
  credits: { inspiredBy: "React Bits · Folder", inspirationUrl: "https://reactbits.dev/components/folder" },
  demo: {},
  status: "stable",
  createdAt: "2026-11-29",
};

export default spec;
