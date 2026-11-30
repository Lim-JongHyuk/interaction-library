"use client";

import { useId } from "react";

export function PhasePortrait({ accent = "#8bf5cb", duration = 4 } = {}) {
  const grid = useId();
  const trace = Array.from({ length: 481 }, (_, i) => {
    const t = (i * Math.PI) / 240;
    return (
      (i ? "L" : "M") +
      (210 + 137 * Math.sin(t * 3 + 0.55)).toFixed(2) +
      " " +
      (100 + 70 * Math.sin(t * 2)).toFixed(2)
    );
  }).join(" ");
  return (
    <svg
      role="img"
      aria-label="Phase Portrait"
      viewBox="0 0 420 200"
      className="mk-phase-portrait"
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
        .mk-phase-portrait .signal { animation: mk-phase-portrait var(--cycle) linear infinite; }
        @keyframes mk-phase-portrait { to { stroke-dashoffset: -100; } }
        @media (prefers-reduced-motion: reduce) { .mk-phase-portrait .signal { animation: none; } }
      `}</style>
      <defs>
        <pattern id={grid} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0v20" opacity=".14" />
        </pattern>
      </defs>
      <rect width="420" height="200" fill={`url(#${grid})`} stroke="none" />
      <path d={trace} stroke="currentColor" opacity=".32" />
      <path
        className="signal"
        d={trace}
        pathLength="100"
        strokeDasharray="17 83"
        strokeWidth="3"
      />
    </svg>
  );
}
