"use client";

import { useId } from "react";

export function ConcertinaType({
  text = "PLEAT",
  accent = "#ffc489",
  duration = 1.8,
} = {}) {
  const id = useId();
  const letters = (
    <text
      x="240"
      y="115"
      textAnchor="middle"
      textLength={Math.min(440, Array.from(text).length * 62)}
      lengthAdjust="spacingAndGlyphs"
      fontFamily="system-ui, sans-serif"
      fontWeight="900"
      fontSize="96"
    >
      {text}
    </text>
  );
  return (
    <svg
      className="mk-concertina-type"
      viewBox="0 0 480 172"
      role="img"
      aria-label={text}
      style={
        {
          width: "min(100%, 36rem)",
          "--cycle": Math.max(0.1, duration) + "s",
          color: accent,
          overflow: "hidden",
        } as import("react").CSSProperties
      }
    >
      <style>{`
        .mk-concertina-type .layer { animation-duration: var(--cycle); animation-fill-mode: both; }
        .mk-concertina-type .layer { animation-name: mk-concertina-type; animation-timing-function: cubic-bezier(.18,.8,.23,1); }
        @keyframes mk-concertina-type { from { transform: translateX(var(--offset)) scaleY(.68); opacity: .1; } to { transform: none; opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .mk-concertina-type .layer { animation: none; } }
      `}</style>
      {Array.from({ length: 8 }, (_, i) => (
        <g key={i}>
          <clipPath id={id + i}>
            <rect x="0" y={20 + i * 15} width="480" height="15.2" />
          </clipPath>
          <g clipPath={`url(#${id + i})`}>
            <g
              className="layer"
              fill={i % 2 ? "currentColor" : "#f6ecdf"}
              style={
                {
                  "--offset": (i % 2 ? 88 : -88) + "px",
                  transformOrigin: "240px 86px",
                  animationDelay: i * 0.035 + "s",
                } as import("react").CSSProperties
              }
            >
              {letters}
            </g>
          </g>
        </g>
      ))}
    </svg>
  );
}
