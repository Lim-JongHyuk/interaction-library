"use client";

import { useMemo, useState } from "react";

export function PressurePress({ text = "PRESS", force = 0.7, accent = "#ffb27c" } = {}) {
  const [position, setPosition] = useState(0.5);
  const chars = useMemo(
    () =>
      Array.from(
        new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(text),
        ({ segment }) => segment,
      ),
    [text],
  );
  return (
    <div
      aria-label={text}
      role="img"
      className="max-w-full py-5 text-center font-black tracking-tight"
      onPointerMove={(event) => {
        const glyph =
          event.target instanceof HTMLElement ? event.target.closest<HTMLElement>("[data-glyph]") : null;
        if (!glyph || !chars.length) return;
        const rect = glyph.getBoundingClientRect();
        const fraction = Math.max(0, Math.min(1, (event.clientX - rect.left) / (rect.width || 1)));
        setPosition((Number(glyph.dataset.glyph) + fraction) / chars.length);
      }}
      onPointerLeave={() => setPosition(0.5)}
      style={{
        color: accent,
        fontSize: `clamp(1.25rem, ${Math.min(16, 64 / Math.max(1, chars.length))}vw, 6rem)`,
      }}
    >
      {chars.map((char, i) => {
        const pressure = Math.exp(-12 * ((i + 0.5) / chars.length - position) ** 2);
        return (
          <span
            aria-hidden="true"
            key={i}
            data-glyph={i}
            className="inline-block origin-bottom whitespace-pre leading-[1.2] motion-reduce:transform-none!"
            style={{
              transform: `scale(${0.82 + pressure * force * 0.28}, ${0.65 + pressure * force * 0.8})`,
            }}
          >
            {char}
          </span>
        );
      })}
    </div>
  );
}
