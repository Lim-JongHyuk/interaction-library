"use client";

import { useId } from "react";

export function SlitFilm({
  text = "LENTI",
  accent = "#ecb6da",
  duration = 5,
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
      className="mk-slit-film"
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
        .mk-slit-film .layer { animation-duration: var(--cycle); animation-iteration-count: infinite; }
        .mk-slit-film .layer { animation-name: mk-slit-film; animation-timing-function: ease-in-out; }
        @keyframes mk-slit-film { 0%,100% { transform: translateY(-11px); } 50% { transform: translateY(11px); } }
        @media (prefers-reduced-motion: reduce) { .mk-slit-film .layer { animation: none; } }
      `}</style>
      {Array.from({ length: 32 }, (_, i) => (
        <g key={i}>
          <clipPath id={id + i}>
            <rect x={i * 15} width="14.6" height="172" />
          </clipPath>
          <g clipPath={`url(#${id + i})`} fill="currentColor">
            <g
              className="layer"
              style={{ animationDelay: (-duration * i) / 24 + "s" }}
            >
              {letters}
            </g>
          </g>
        </g>
      ))}
    </svg>
  );
}
