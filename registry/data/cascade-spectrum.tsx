"use client";

import { useId } from "react";

export function CascadeSpectrum({ accent = "#c4a0ff", duration = 4 } = {}) {
  const grid = useId();

  return (
    <svg
      role="img"
      aria-label="Cascade Spectrum"
      viewBox="0 0 420 200"
      className="mk-cascade-spectrum"
      fill="none"
      stroke="currentColor"
      style={
        {
          width: "min(100%, 32rem)",
          "--cycle": Math.max(0.1, duration) + "s",
          color: accent,
          background: "#13151a",
          borderRadius: 10,
        } as import("react").CSSProperties
      }
    >
      <style>{`
        .mk-cascade-spectrum .signal { animation: mk-cascade-spectrum var(--cycle) ease-in-out infinite; }
        @keyframes mk-cascade-spectrum { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-9px); } }
        @media (prefers-reduced-motion: reduce) { .mk-cascade-spectrum .signal { animation: none; } }
      `}</style>
      <defs>
        <pattern id={grid} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0v20" opacity=".14" />
        </pattern>
      </defs>
      <rect width="420" height="200" fill={`url(#${grid})`} stroke="none" />
      {Array.from({ length: 14 }, (_, layer) => {
        const y = 55 + layer * 7;
        const curve = Array.from({ length: 91 }, (_, i) => {
          const peak =
            Math.exp(-((i - 32 - layer * 1.6) ** 2) / 90) * 32 +
            Math.exp(-((i - 68 + layer * 0.8) ** 2) / 25) * 18;
          return (
            42 +
            i * 3.4 -
            layer * 0.9 +
            "," +
            (y - peak * (0.68 + 0.32 * Math.sin(i * 0.7 + layer * 0.4)))
          );
        }).join(" ");
        return (
          <polygon
            className="signal"
            key={layer}
            points={`${curve} ${348 - layer * 0.9},${y + 1} ${42 - layer * 0.9},${y + 1}`}
            fill="#14131e"
            strokeOpacity={0.3 + layer * 0.05}
            style={{ animationDelay: (-duration * layer) / 18 + "s" }}
          />
        );
      })}
    </svg>
  );
}
