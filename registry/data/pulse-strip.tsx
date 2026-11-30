"use client";

import { useId } from "react";

export function PulseStrip({ accent = "#ff8e9c", duration = 4 } = {}) {
  const grid = useId();
  const trace =
    "M14 108h26q5 -9 10 0h10l4 7 6 -53 6 78 5 -32h12q8 -19 16 0h35q5 -9 10 0h10l4 7 6 -53 6 78 5 -32h12q8 -19 16 0h35q5 -9 10 0h10l4 7 6 -53 6 78 5 -32h12q8 -19 16 0h59";
  return (
    <svg
      role="img"
      aria-label="Pulse Strip"
      viewBox="0 0 420 200"
      className="mk-pulse-strip"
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
        .mk-pulse-strip .signal { animation: mk-pulse-strip var(--cycle) linear infinite; }
        @keyframes mk-pulse-strip { to { stroke-dashoffset: -100; } }
        @media (prefers-reduced-motion: reduce) { .mk-pulse-strip .signal { animation: none; } }
      `}</style>
      <defs>
        <pattern id={grid} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0v20" opacity=".14" />
        </pattern>
      </defs>
      <rect width="420" height="200" fill={`url(#${grid})`} stroke="none" />
      <path d={trace} opacity=".28" />
      <path
        className="signal"
        d={trace}
        pathLength="100"
        strokeDasharray="12 88"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
