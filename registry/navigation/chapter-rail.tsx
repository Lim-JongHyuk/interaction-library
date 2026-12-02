"use client";

// deps: React
import { useEffect, useId, useRef, useState, type ReactNode } from "react";

interface Chapter {
  id: string;
  title: string;
  body: ReactNode;
}

interface ChapterRailProps {
  title?: string;
  accent?: string;
  height?: number;
  chapters?: readonly Chapter[];
}

const fieldNotes: Chapter[] = [
  { id: "stock", title: "Paper stock", body: "Hold the sheet up to the light. Cotton fibres leave a soft, uneven edge and take a deep impression. Mark the grain before cutting the sheet to size." },
  { id: "ink", title: "Mixing ink", body: "Pull a small amount across the slab with a knife. Roll it into a thin film, then lift a proof on a scrap of the same stock. Judge the colour after it dries." },
  { id: "press", title: "First proof", body: "Set the paper against the guides and lower the platen. Lift from one corner to keep the sheet flat. Check the counters and the depth of the impression." },
];

export function ChapterRail({ title = "Letterpress notes", accent = "#d86c3c", height = 184, chapters = fieldNotes }: ChapterRailProps = {}) {
  const viewport = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const meter = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const prefix = useId();
  const selected = Math.min(index, chapters.length - 1);

  useEffect(() => {
    const pane = viewport.current, pages = content.current;
    if (!pane || !pages) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const range = pane.scrollHeight - pane.clientHeight;
      const progress = range > 0 ? Math.min(1, Math.max(0, pane.scrollTop / range)) : 0;
      if (meter.current) meter.current.style.transform = `scaleX(${progress})`;
      let active = 0;
      const cursor = pane.scrollTop + Math.min(40, pane.clientHeight / 4);
      for (const [i, section] of Array.from(pages.children).entries()) {
        if ((section as HTMLElement).offsetTop > cursor) break;
        active = i;
      }
      setIndex(range > 0 && pane.scrollTop >= range - 1 ? pages.children.length - 1 : active);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const observer = new ResizeObserver(schedule);
    observer.observe(pane);
    observer.observe(pages);
    pane.addEventListener("scroll", schedule, { passive: true });
    schedule();
    return () => {
      observer.disconnect();
      pane.removeEventListener("scroll", schedule);
      cancelAnimationFrame(frame);
    };
  }, [chapters]);

  return (
    <div className="w-full max-w-lg overflow-hidden rounded-lg border border-[#cdc4b5] bg-[#f1ebde] text-[#2c2a26]">
      <header className="flex items-baseline justify-between gap-2 border-b border-[#cdc4b5] px-4 py-2">
        <strong className="break-words font-serif text-lg">{title}</strong>
        <span className="shrink-0 font-mono text-xs tabular-nums">{selected + 1} / {chapters.length}</span>
      </header>
      {chapters.length === 0 ? <p className="p-4 text-sm">No chapters.</p> : (
        <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,2fr)]" style={{ height }}>
          <nav aria-label={title + " chapters"} className="overflow-y-auto overscroll-contain border-r border-[#cdc4b5] bg-[#e4ddcf] py-2">
            {chapters.map((chapter, i) => <button type="button" key={chapter.id}
              aria-controls={`${prefix}-${chapter.id}`} aria-current={selected === i ? "location" : undefined}
              onClick={() => {
                const section = content.current?.children[i] as HTMLElement | undefined;
                if (section) viewport.current?.scrollTo({ top: section.offsetTop });
              }}
              className="relative block w-full break-words px-3 py-2 text-left text-xs leading-tight hover:bg-black/5 focus-visible:outline-2 focus-visible:-outline-offset-2"
              style={{ fontWeight: selected === i ? 700 : 450 }}>
              {selected === i && <span aria-hidden="true" className="absolute inset-y-1.5 left-0 w-[3px]" style={{ background: accent }} />}
              {chapter.title}
            </button>)}
          </nav>
          <div className="relative min-h-0">
            <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[3px]"><div ref={meter} className="h-full origin-left scale-x-0" style={{ background: accent }} /></div>
            <div ref={viewport} tabIndex={0} role="region" aria-label={title}
              className="h-full overflow-y-auto overscroll-contain motion-safe:scroll-smooth focus-visible:outline-2 focus-visible:-outline-offset-2">
              <div ref={content} className="relative">
                {chapters.map((chapter, i) => <section id={`${prefix}-${chapter.id}`} key={chapter.id}
                  style={{ minHeight: height }} className="border-b border-[#d6cebf] px-4 py-4 last:border-0">
                  <span aria-hidden="true" className="font-mono text-xs text-[#665e51]">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-1 break-words font-serif text-2xl leading-none">{chapter.title}</h3>
                  <div className="mt-3 break-words text-sm leading-relaxed">{chapter.body}</div>
                </section>)}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
