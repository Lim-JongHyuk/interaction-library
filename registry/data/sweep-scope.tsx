"use client";

import { useId } from "react";

export function SweepScope({ accent = "#a3ebb9", duration = 4 } = {}) {
  const grid = useId();

  return (
    <svg
      role="img"
      aria-label="Sweep Scope"
      viewBox="0 0 420 200"
      className="mk-sweep-scope"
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
        .mk-sweep-scope .signal { animation: mk-sweep-scope var(--cycle) linear infinite; }
        @keyframes mk-sweep-scope { to { transform: rotate(360deg); } }
        .mk-sweep-scope .contact { animation: mk-scope-contact var(--cycle) linear infinite; }
        @keyframes mk-scope-contact { 0%,100% { opacity: 1; } 52%,96% { opacity: .2; } }
        @media (prefers-reduced-motion: reduce) { .mk-sweep-scope .signal, .mk-sweep-scope .contact { animation: none; } }
      `}</style>
      <defs>
        <pattern id={grid} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0v20" opacity=".14" />
        </pattern>
      </defs>
      <rect width="420" height="200" fill={`url(#${grid})`} stroke="none" />
      <g transform="translate(210 100)">
        {[23, 46, 69, 85].map((r) => (
          <circle
            key={r}
            r={r}
            opacity=".34"
            strokeDasharray={r === 85 ? "1 3" : undefined}
          />
        ))}
        <path d="M-86 0h172 M0-86v172" opacity=".4" />
        {[
          [33, -38],
          [-52, 16],
          [18, 32],
        ].map(([x, y]) => (
          <g key={x} className="contact" transform={`translate(${x} ${y})`}
            style={{ animationDelay: (Math.atan2(y, x) / (Math.PI * 2) - 1) * duration + "s" }}>
            <circle r="3" fill="currentColor" />
            <circle r="7" opacity=".35" />
          </g>
        ))}
        <g className="signal">
          {Array.from({ length: 22 }, (_, i) => (
            <path
              key={i}
              transform={`rotate(${-i * 1.6})`}
              d="M0 0L82 0L82 -2.4Z"
              fill="currentColor"
              stroke="none"
              opacity={0.42 * (1 - i / 22)}
            />
          ))}
          <path d="M0 0h83" />
        </g>
      </g>
    </svg>
  );
}
