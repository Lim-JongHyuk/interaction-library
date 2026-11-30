"use client";

import { useState, type CSSProperties } from "react";

export function MosaicExchange({ columns = 16, duration = 640, accent = "#da8666" } = {}) {
  const [flipped, setFlipped] = useState(false);
  const cols = Math.max(2, Math.min(32, Math.round(columns)));
  const rows = Math.ceil(cols * 0.55);
  const plate = `radial-gradient(circle at 73% 35%, #ffedbd 0 12%, transparent 12.5%), repeating-linear-gradient(-32deg, transparent 0 13%, #27263b 13.3% 21%, transparent 21.3% 29%),linear-gradient(30deg,#66495d,${accent})`;
  return (
    <button
      type="button"
      aria-label="Switch print plate"
      aria-pressed={flipped}
      onClick={() => setFlipped(!flipped)}
      className="relative isolate aspect-[1.85] w-full max-w-sm overflow-hidden rounded-xl border border-white/20 text-left"
      style={{
        background:
          "radial-gradient(circle at 28% 35%, #f9c777 0 13%, transparent 13.5%),repeating-radial-gradient(ellipse at 74% 135%,#123f48 0 13%,#779b80 13.5% 22%,#163f48 23% 28%)",
      }}
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 grid"
        style={{ gridTemplateColumns: `repeat(${cols},1fr)`, gridTemplateRows: `repeat(${rows},1fr)` }}
      >
        {Array.from({ length: cols * rows }, (_, i) => {
          const x = i % cols,
            y = Math.floor(i / cols);
          const order = (x + y + ((i * 13) % 5)) / (cols + rows + 3);
          return (
            <i
              key={i}
              className="motion-safe:transition-opacity"
              style={
                {
                  opacity: flipped ? 1 : 0,
                  backgroundImage: plate,
                  backgroundSize: `${cols * 100}% ${rows * 100}%`,
                  backgroundPosition: `${(100 * x) / (cols - 1)}% ${(100 * y) / (rows - 1)}%`,
                  transitionProperty: "opacity",
                  transitionDuration: "var(--tile-fade)",
                  transitionDelay: "var(--tile-delay)",
                  "--tile-fade": duration * 0.14 + "ms",
                  "--tile-delay": (flipped ? order : 1 - order) * duration * 0.86 + "ms",
                } as CSSProperties
              }
            />
          );
        })}
      </span>
      <style>{`@media(prefers-reduced-motion:reduce){[aria-label="Switch print plate"] i {transition:none!important}}`}</style>
      <span className="absolute bottom-3 left-3 rounded bg-black/70 px-2 py-1 font-mono text-xs text-white">
        {flipped ? "PLATE 02" : "PLATE 01"} ↔
      </span>
    </button>
  );
}
