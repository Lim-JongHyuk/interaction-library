"use client";

import { useId, useState } from "react";

export function IrisDiaphragm({ accent = "#dfc28f", text = "Aperture" } = {}) {
  const [opening, setOpening] = useState(44);
  const clip = useId();
  return (
    <div
      className="mk-irisdiaphragm"
      style={{ display: "grid", width: "100%", justifyItems: "center" }}
    >
      <style>{`@media (prefers-reduced-motion: reduce) { .mk-irisdiaphragm * { transition: none !important; } }`}</style>
      <div style={{ width: "min(100%,18rem)", color: accent }}>
        <svg
          aria-hidden="true"
          viewBox="-100 -94 200 188"
          style={{ width: "100%", maxHeight: 176 }}
        >
          <defs>
            <clipPath id={clip}>
              <circle r="76" />
            </clipPath>
          </defs>
          <circle r="88" fill="#222429" stroke="#77756e" />
          <circle
            r="82"
            fill="none"
            stroke="currentColor"
            strokeDasharray="1 5"
          />
          <g clipPath={`url(#${clip})`}>
            <circle r="77" fill="currentColor" />
            {Array.from({ length: 8 }, (_, i) => {
              const radius = 8 + opening * 0.43;
              const corner = radius * Math.tan(Math.PI / 8);
              return (
                <path
                  key={i}
                  transform={`rotate(${45 * i + opening * 0.28})`}
                  d={`M${radius} ${-corner} L${radius} ${corner} L80 83 L118 20 L113 -35Z`}
                  fill={`hsl(215 9% ${22 + i * 2}%)`}
                  stroke="#11151a"
                  strokeWidth="1.1"
                />
              );
            })}
          </g>
        </svg>
        <label style={{ display: "grid", gap: 8, font: "13px system-ui" }}>
          {text}
          <input
            type="range"
            min="0"
            max="100"
            value={opening}
            onChange={(e) => setOpening(e.currentTarget.valueAsNumber)}
            style={{ width: "100%", accentColor: accent }}
          />
        </label>
      </div>
    </div>
  );
}
