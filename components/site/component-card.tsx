"use client";

import Link from "next/link";
import { Suspense } from "react";
import type { MotionSpec } from "@/lib/spec";
import { defaultParamValues } from "@/lib/codegen";
import { registryComponents } from "@/lib/registry-components";
import { LazyPreview } from "@/components/site/lazy-preview";
import { PreviewBoundary } from "@/components/studio/preview-boundary";

export function ComponentCard({ spec, gallery = false }: { spec: MotionSpec; gallery?: boolean }) {
  const Preview = registryComponents[`${spec.category}/${spec.slug}`];
  const posterText =
    (spec.demo.text as string | undefined) ??
    (spec.params[0]?.control === "text" ? String(spec.params[0].default) : spec.name);
  // sections 카테고리의 scroll 트리거 컴포넌트는 sticky+vh 풀페이지 핀 레이아웃을
  // 전제로 하므로, 카탈로그 카드에 여러 개가 동시에 라이브 마운트되면 스크롤 연동
  // spring/transform 계산이 겹쳐 메인 스레드가 멈춘다. 카드에서는 항상 poster만 표시.
  const isPinnedScrollSection = spec.category === "sections" && spec.trigger === "scroll";
  const poster = <span className="text-sm text-muted-foreground">{posterText}</span>;

  return (
    <Link
      href={`/docs/${spec.category}/${spec.slug}`}
      aria-label={`View ${spec.name}`}
      style={{ contentVisibility: "auto", containIntrinsicSize: "auto 240px" }}
      className={
        gallery
          ? "group relative flex min-h-[280px] overflow-hidden border border-dashed border-border bg-black p-3 transition-colors hover:border-accent hover:bg-[#050505] sm:min-h-[330px]"
          : "group flex flex-col gap-3 rounded-xl border border-border bg-card p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-[0_8px_30px_-12px_var(--accent)]"
      }
    >
      {/* 고정 높이 프리뷰 캔버스 — 뷰포트 근처에서만 라이브 마운트(LazyPreview), 넘치면 클립.
          카드 전체가 링크이므로 프리뷰 내부 버튼이 클릭을 가로채지 않도록 pointer-events 차단 */}
      <div
        inert
        aria-hidden="true"
        className={
          gallery
            ? "pointer-events-none relative flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-black p-4"
            : "pointer-events-none relative h-36 overflow-hidden rounded-lg bg-muted"
        }
      >
        {isPinnedScrollSection ? (
          <div className="flex h-full w-full items-center justify-center">
            {poster}
          </div>
        ) : (
          <LazyPreview
            className="absolute inset-0 flex items-center justify-center p-3 [&>*]:max-h-full [&>*]:max-w-full"
            poster={poster}
            // Gallery cards only run while they are actually on screen. This
            // keeps the first viewport to the visible 6–8 previews and avoids
            // starting the next row's Canvas/WebGL loops ahead of time.
            rootMargin={gallery ? "0px" : "80px"}
          >
            {Preview ? (
              <PreviewBoundary fallback={poster}>
                <Suspense fallback={poster}><Preview {...spec.demo} {...defaultParamValues(spec)} /></Suspense>
              </PreviewBoundary>
            ) : (
              poster
            )}
          </LazyPreview>
        )}
      </div>
      <div
        className={
          gallery
            ? "absolute bottom-0 left-0 right-0 flex items-center justify-between border-t border-border bg-background/95 px-3 py-2 font-mono text-xs transition-transform duration-200 sm:translate-y-full group-hover:translate-y-0 group-focus-visible:translate-y-0 motion-reduce:transition-none"
            : "flex flex-col gap-1.5"
        }
      >
        <span className="text-sm font-medium tracking-tight">{spec.name}</span>
        <div className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
          <span className="rounded-full border border-border px-1.5 py-0.5 transition-colors group-hover:border-accent/50 group-hover:text-accent">
            {spec.trigger}
          </span>
          {spec.tags.slice(0, 2).map((tag) => (
            <span key={tag}>#{tag}</span>
          ))}
        </div>
      </div>
    </Link>
  );
}
