"use client";

export function RegistrationPass({
  text = "PROOF",
  accent = "#f77e69",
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
      className="mk-registration-pass"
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
        .mk-registration-pass .layer { animation-duration: var(--cycle); animation-fill-mode: both; }
        .mk-registration-pass .layer { animation-name: mk-registration-pass; animation-timing-function: cubic-bezier(.23,.8,.2,1); }
        @keyframes mk-registration-pass { from { transform: translate(var(--dx),var(--dy)) rotate(var(--angle)); } to { transform: none; } }
        @media (prefers-reduced-motion: reduce) { .mk-registration-pass .layer { animation: none; } }
      `}</style>
      <path
        d="M14 42v-9h10 M456 33h10v9 M14 130v9h10 M456 139h10v-9"
        fill="none"
        stroke="currentColor"
      />
      {[
        ["#60bdd3", "-32px", "13px", "-4deg"],
        [accent, "30px", "-15px", "3deg"],
      ].map(([ink, x, y, angle]) => (
        <g
          className="layer"
          key={x}
          fill={ink}
          style={
            {
              "--dx": x,
              "--dy": y,
              "--angle": angle,
              transformOrigin: "center",
            } as import("react").CSSProperties
          }
        >
          {letters}
        </g>
      ))}
      <g fill="none" stroke="#fff7e9" strokeWidth="1.4">
        {letters}
      </g>
    </svg>
  );
}
