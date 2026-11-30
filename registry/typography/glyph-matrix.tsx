"use client";

import { useEffect, useRef } from "react";

export function GlyphMatrix({ text = "WAVE", accent = "#a6efbc", period = 3 } = {}) {
  const display = useRef<HTMLPreElement>(null);
  useEffect(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 84;
    canvas.height = 23;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.font = "900 27px Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, 42, 12, 80);
    const pixels = ctx.getImageData(0, 0, 84, 23).data;
    const ramp = " .:;+=x#@";
    Array.from(display.current?.children ?? []).forEach((row, y) => {
      row.textContent = Array.from({ length: 84 }, (_, x) => {
        const opacity = pixels[(y * 84 + x) * 4 + 3] / 255;
        const shade = opacity * (0.76 + 0.24 * Math.cos(x * 0.18 + y * 0.36));
        return ramp[Math.round(shade * (ramp.length - 1))];
      }).join("");
    });
  }, [text]);
  return (
    <div
      role="img"
      aria-label={text}
      className="w-full max-w-md overflow-hidden rounded-lg bg-[#081912] px-3 py-6"
      style={{ color: accent, containerType: "inline-size" }}
    >
      <style>{`@keyframes orbitGlyphScan { 50% { transform: translateX(.9ch); opacity:.64 } }
        @media (prefers-reduced-motion:no-preference) { .orbit-glyph-scan { animation: orbitGlyphScan ease-in-out infinite; } }`}</style>
      <pre
        ref={display}
        aria-hidden="true"
        className="text-center font-mono leading-[1.1]"
        style={{ fontSize: "1.9cqi" }}
      >
        {Array.from({ length: 23 }, (_, i) => (
          <span
            key={i}
            className="orbit-glyph-scan block whitespace-pre"
            style={{ animationDuration: period + "s", animationDelay: -(i / 23) * period + "s" }}
          />
        ))}
      </pre>
    </div>
  );
}
