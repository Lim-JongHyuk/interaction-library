"use client";

export function OrbitalTracks({ period = 12, accent = "#a5f3fc", reverse = false } = {}) {
  return (
    <svg viewBox="0 0 320 220" role="img" aria-label="Satellites on two orbital tracks" className="h-full max-h-64 w-full">
      <g transform="translate(160 110)">
        <circle r="22" fill={accent} fillOpacity=".12" />
        <circle r="10" fill={accent} />
        {[52, 92].map((radius, index) => (
          <g key={radius}>
            <circle r={radius} fill="none" stroke={accent} strokeOpacity=".36" strokeDasharray={index ? "2 4" : undefined} />
            <g className="motion-safe:animate-spin" style={{
              transformOrigin: "0 0",
              animationDuration: (index ? period * 1.6 : period) + "s",
              animationDirection: Boolean(index) === reverse ? "normal" : "reverse",
            }}>
              {[20, 165, 270].map((angle, i) => (
                <g key={angle} transform={`rotate(${angle + index * 42}) translate(${radius} 0)`}>
                  <circle r={i === 0 ? 11 : 6} fill={accent} fillOpacity=".16" />
                  <circle r={i === 0 ? 6 : 3} fill={accent} />
                </g>
              ))}
            </g>
          </g>
        ))}
      </g>
    </svg>
  );
}
