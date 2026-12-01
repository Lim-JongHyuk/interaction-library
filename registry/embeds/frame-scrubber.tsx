"use client";

// deps: React
import { useId, useState } from "react";

interface FrameScrubberProps {
  title?: string;
  ink?: string;
  frameCount?: number;
  frames?: { src: string; alt: string }[];
}

export function FrameScrubber({
  title = "Disc study", ink = "#2452b6", frameCount = 36, frames,
}: FrameScrubberProps = {}) {
  const id = useId();
  const count = frames?.length ?? (Number.isFinite(frameCount) ? Math.max(2, Math.min(120, Math.round(frameCount))) : 36);
  const [position, setPosition] = useState(0);
  const index = Math.max(0, Math.min(count - 1, position));
  const phase = count ? index / count : 0;
  const frame = frames?.[index];

  return (
    <figure className="flex max-h-full w-full max-w-sm flex-col overflow-hidden rounded-xl border border-stone-400 bg-[#ece8dd] text-[#272720]">
      <figcaption className="flex shrink-0 items-baseline justify-between gap-3 border-b border-black/20 px-4 py-2">
        <span className="min-w-0 break-words text-sm font-semibold">{title}</span>
        <span aria-hidden="true" className="whitespace-nowrap font-mono text-xs tabular-nums">
          {String(count ? index + 1 : 0).padStart(2, "0")} / {String(count).padStart(2, "0")}
        </span>
      </figcaption>
      <div className="grid aspect-[2/1] min-h-0 place-items-center overflow-hidden">
        {frame ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={frame.src} alt={frame.alt} draggable={false} className="h-full w-full object-contain" />
        ) : count === 0 ? <p className="text-sm">No frames available.</p> : (
          <svg viewBox="0 0 320 160" role="img" aria-label={`Overlapping line discs, frame ${index + 1}`} className="h-full w-full">
            {[0, 1].map(layer => {
              const angle = phase * Math.PI * 2 + layer * Math.PI;
              const x = 160 + Math.cos(angle) * 31;
              const y = 80 + Math.sin(angle) * 11;
              return (
                <g key={layer} fill="none" stroke={layer ? ink : "#373a33"} strokeWidth="1.35">
                  {Array.from({ length: 20 }, (_, ring) => (
                    <circle key={ring} cx={x} cy={y} r={5 + ring * 2.8} />
                  ))}
                </g>
              );
            })}
          </svg>
        )}
      </div>
      <label htmlFor={id} className="flex min-h-11 shrink-0 items-center gap-3 border-t border-black/20 px-4 py-2 font-mono text-xs">
        Frame
        <input id={id} type="range" min={1} max={Math.max(1, count)} value={index + 1}
          disabled={count < 2} aria-valuetext={count ? `Frame ${index + 1} of ${count}` : "No frames"}
          onChange={event => setPosition(event.currentTarget.valueAsNumber - 1)}
          className="min-w-0 flex-1 cursor-ew-resize" style={{ accentColor: ink }} />
      </label>
    </figure>
  );
}
