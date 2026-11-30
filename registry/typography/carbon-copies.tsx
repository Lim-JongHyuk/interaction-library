"use client";

export function CarbonCopies({
  text = "Relief",
  accent = "#bf9dfc",
  duration = 5,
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
      className="mk-carbon-copies"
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
        .mk-carbon-copies .layer { animation-duration: var(--cycle); animation-iteration-count: infinite; }
        .mk-carbon-copies .layer { animation-name: mk-carbon-copies; animation-timing-function: ease-in-out; }
        @keyframes mk-carbon-copies { 0%,100% { transform: translate(0,0); } 50% { transform: translate(var(--dx),var(--dy)); } }
        @media (prefers-reduced-motion: reduce) { .mk-carbon-copies .layer { animation: none; } }
      `}</style>
      {Array.from({ length: 9 }, (_, i) => (
        <g
          key={i}
          className="layer"
          fill={i === 8 ? "#f5f1ff" : "currentColor"}
          stroke="#262035"
          strokeWidth="1"
          style={
            {
              "--dx": (8 - i) * 2.6 + "px",
              "--dy": (8 - i) * 2 + "px",
            } as import("react").CSSProperties
          }
        >
          {letters}
        </g>
      ))}
    </svg>
  );
}
