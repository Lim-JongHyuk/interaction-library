"use client";

import { useId } from "react";

export function PendulumChoir({ accent = "#e9b57b", duration = 4 } = {}) {
  const grid = useId();

  return (
    <svg
      role="img"
      aria-label="Pendulum Choir"
      viewBox="0 0 420 200"
      className="mk-pendulum-choir"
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
        .mk-pendulum-choir .signal { animation: mk-pendulum-choir var(--cycle) ease-in-out infinite; }
        @keyframes mk-pendulum-choir { 0%,100% { transform: rotate(-18deg); } 50% { transform: rotate(18deg); } }
        @media (prefers-reduced-motion: reduce) { .mk-pendulum-choir .signal { animation: none; } }
      `}</style>
      <defs>
        <pattern id={grid} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0v20" opacity=".14" />
        </pattern>
      </defs>
      <rect width="420" height="200" fill={`url(#${grid})`} stroke="none" />
      <path d="M57 28h306" strokeOpacity=".6" strokeWidth="3" />
      {Array.from({ length: 13 }, (_, i) => {
        const x = 74 + i * 22.5,
          length = 78 + i * 3.4;
        return (
          <g key={i} transform={`translate(${x} 28)`}>
            <g
              className="signal"
              style={{
                animationDuration: duration * (1 + i / 30) + "s",
                animationDelay: -i * 0.12 + "s",
              }}
            >
              <path d={`M0 0v${length}`} strokeOpacity=".55" />
              <circle cy={length} r="6.5" fill="currentColor" />
              <circle
                cx="-1.8"
                cy={length - 2}
                r="1.5"
                fill="#fff1d9"
                stroke="none"
              />
            </g>
          </g>
        );
      })}
    </svg>
  );
}
