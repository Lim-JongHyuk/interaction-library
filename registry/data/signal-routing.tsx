"use client";

export function SignalRouting({ duration = 3, accent = "#7dd3fc", reverse = false } = {}) {
  return (
    <svg role="img" aria-label={reverse ? "Signals from the hub to three channels" : "Three channels feeding a signal hub"} viewBox="0 0 360 180" className="w-full max-w-md">
      <style>{`@keyframes orbitRoutePulse { from { stroke-dashoffset: 0; } to { stroke-dashoffset: -100; } }
        @media (prefers-reduced-motion: no-preference) { .orbit-route-pulse { animation: orbitRoutePulse linear infinite; } }`}</style>
      {[34, 90, 146].map((y, i) => {
        const path = `M64 ${y} H105 C145 ${y},155 90,195 90 H272`;
        return (
          <g key={y}>
            <path d={path} fill="none" stroke={accent} strokeWidth="2" opacity=".24" />
            <path className="orbit-route-pulse" d={path} fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round"
              pathLength="100" strokeDasharray="9 91" strokeDashoffset={-i * 24} style={{
                animationDuration: duration + "s", animationDelay: -i * duration / 3 + "s", animationDirection: reverse ? "reverse" : "normal",
              }} />
            <rect x="13" y={y - 16} width="54" height="32" rx="8" fill="#15252d" stroke={accent} strokeOpacity=".5" />
            <text x="40" y={y + 4} textAnchor="middle" fill="#e8f4ff" fontFamily="monospace" fontSize="12">{["CH A", "CH B", "CH C"][i]}</text>
          </g>
        );
      })}
      <circle cx="280" cy="90" r="27" fill="#102029" stroke={accent} />
      <path d="M267 91h6l4-10 6 18 4-8h6" fill="none" stroke={accent} strokeWidth="2" />
    </svg>
  );
}
