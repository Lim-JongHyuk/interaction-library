"use client";

export function NibTrace({
  text = "Trace",
  accent = "#8bdbc8",
  duration = 1.8,
} = {}) {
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
      className="mk-nib-trace"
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
        .mk-nib-trace .layer { animation-duration: var(--cycle); animation-fill-mode: both; }
        .mk-nib-trace .layer { animation-name: mk-nib-trace; }
        @keyframes mk-nib-trace { 0% { stroke-dasharray: 1 580; fill-opacity: 0; } 68% { fill-opacity: 0; } 100% { stroke-dasharray: 580 0; fill-opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .mk-nib-trace .layer { animation: none; } }
      `}</style>
      <g fill="currentColor" opacity=".13">
        {letters}
      </g>
      <g
        className="layer"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        {letters}
      </g>
    </svg>
  );
}
