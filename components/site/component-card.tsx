"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import posterIds from "@/lib/preview-posters.json";
import Link from "next/link";
import type { CatalogEntry } from "@/lib/library";
import { CATEGORY_ICONS } from "@/components/site/category-icons";
import { RegistryPreview } from "@/components/site/registry-preview";
import { cn } from "@/lib/cn";

const posters = new Set(posterIds);
const playEvent = "orbit:play-preview";

export function ComponentCard({ spec, gallery = false }: { spec: CatalogEntry; gallery?: boolean }) {
  const [playing, setPlaying] = useState(false);
  const canvasRef = useRef<HTMLDivElement>(null);
  const id = `${spec.category}/${spec.slug}`;
  const Icon = CATEGORY_ICONS[spec.category];
  const Heading = gallery ? "h2" : "h3";
  const sampleText = spec.previewProps.text ?? "Aa";
  const canPlay = !(spec.category === "sections" && spec.trigger === "scroll");

  useEffect(() => {
    if (!playing || !canvasRef.current) return;
    const stop = () => setPlaying(false);
    const onVisibilityChange = () => {
      if (document.hidden) stop();
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) stop();
    });
    observer.observe(canvasRef.current);
    window.addEventListener(playEvent, stop);
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      observer.disconnect();
      window.removeEventListener(playEvent, stop);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [playing]);

  return (
    <article className="group min-w-0 overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-accent/50">
      <div ref={canvasRef} className={cn("relative isolate overflow-hidden bg-muted", gallery ? "h-52 sm:h-60" : "h-44")}>
        {playing ? (
          <div className="dark orbit-preview-content absolute inset-0 grid grid-cols-[minmax(0,1fr)] grid-rows-[minmax(0,1fr)] place-items-center overflow-hidden bg-[#111116] text-white">
            <RegistryPreview
              id={id}
              values={spec.previewProps}
              loading={<span role="status" className="text-sm text-zinc-300">Loading preview…</span>}
              unavailable={<span role="status" className="text-sm text-zinc-300">Preview unavailable</span>}
            />
          </div>
        ) : (
          <Link href={`/docs/${id}`} tabIndex={-1} aria-hidden="true" prefetch={false} className={cn("absolute inset-0 grid place-items-center", !posters.has(id) && "orbit-card-poster")} data-category={spec.category} data-trigger={spec.trigger} data-motion={spec.slug}>
            {posters.has(id) ? (
              <Image src={`/previews/${id}.webp`} alt="" width={680} height={380} unoptimized className="h-full w-full object-contain bg-[#111116]" />
            ) : spec.category === "typography" ? <span className="relative z-10 line-clamp-2 max-w-4/5 text-center">{sampleText}</span> : <Icon className="relative z-10 size-10" />}
          </Link>
        )}
        {canPlay && (
          <button
            type="button"
            aria-label={`Preview ${spec.name}`}
            aria-pressed={playing}
            onClick={() => {
              if (!playing) window.dispatchEvent(new Event(playEvent));
              setPlaying(!playing);
            }}
            className="absolute bottom-3 right-3 z-10 inline-flex min-h-9 items-center gap-2 rounded-md border border-border bg-background px-3 text-xs font-medium text-foreground hover:border-accent hover:text-accent"
          >
            <span aria-hidden="true">{playing ? "■" : "▷"}</span>
            {playing ? "Stop" : "Preview"}
          </button>
        )}
      </div>
      <div className="p-4">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <Heading className="text-sm font-semibold tracking-tight">
            <Link href={`/docs/${id}`} prefetch={false} className="hover:text-accent hover:underline underline-offset-4">
              {spec.name}<span className="ml-1.5 text-muted-foreground" aria-hidden="true">↗</span>
            </Link>
          </Heading>
          <span className="font-mono text-[11px] text-muted-foreground">{spec.trigger}</span>
        </div>
        <p className="mt-2 text-sm leading-5 text-muted-foreground">{spec.description}</p>
      </div>
    </article>
  );
}
