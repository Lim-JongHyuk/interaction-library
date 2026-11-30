"use client";

import { useState } from "react";

export function SurveySight({ accent = "#e1ff9c", interval = 24 } = {}) {
  const [point, setPoint] = useState({ x: 64, y: 41 });
  const clamp = (value: number) => Math.max(0, Math.min(100, value));
  return (
    <div
      tabIndex={0}
      role="group"
      aria-label="Survey map. Use arrow keys to move the sight."
      onKeyDown={(event) => {
        const offsets: Record<string, number[]> = {
          ArrowLeft: [-1, 0],
          ArrowRight: [1, 0],
          ArrowUp: [0, -1],
          ArrowDown: [0, 1],
        };
        const offset = offsets[event.key];
        if (!offset) return;
        event.preventDefault();
        setPoint((p) => ({ x: clamp(p.x + offset[0]), y: clamp(p.y + offset[1]) }));
      }}
      onPointerMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        setPoint({
          x: clamp(((event.clientX - rect.left) * 100) / rect.width),
          y: clamp(((event.clientY - rect.top) * 100) / rect.height),
        });
      }}
      className="relative aspect-[1.85] w-full max-w-sm cursor-crosshair overflow-hidden rounded-xl border border-white/20 bg-[#172722] font-mono"
      style={{
        color: accent,
        backgroundImage:
          "linear-gradient(#839c8028 1px,transparent 1px),linear-gradient(90deg,#839c8028 1px,transparent 1px)",
        backgroundSize: `${interval}px ${interval}px`,
      }}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 300 160"
        className="absolute inset-0 size-full"
        preserveAspectRatio="none"
      >
        {Array.from({ length: 8 }, (_, i) => (
          <path
            key={i}
            d="M-20 96Q55 46 86 80T160 78Q201 34 252 58T326 30"
            transform={`translate(0 ${i * 7 - 18})`}
            fill="none"
            stroke="#9fba91"
            opacity=".4"
          />
        ))}
      </svg>
      <i className="absolute inset-y-0 w-px bg-current" style={{ left: point.x + "%" }} />
      <i className="absolute inset-x-0 h-px bg-current" style={{ top: point.y + "%" }} />
      <i
        className="absolute size-6 -translate-1/2 rounded-full border"
        style={{ left: point.x + "%", top: point.y + "%" }}
      />
      <output className="absolute bottom-3 left-3 rounded bg-black/70 px-2 py-1 text-xs">
        X {point.x.toFixed(0).padStart(3, "0")} · Y {point.y.toFixed(0).padStart(3, "0")}
      </output>
    </div>
  );
}
