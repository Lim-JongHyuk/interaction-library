"use client";

import { useId, useState } from "react";

export function LouverPrint({ accent = "#81d9ce", text = "Print angle" } = {}) {
  const [angle, setAngle] = useState(32);
  const id = useId();
  return (
    <div
      className="mk-louverprint"
      style={{ display: "grid", width: "100%", justifyItems: "center" }}
    >
      <style>{`@media (prefers-reduced-motion: reduce) { .mk-louverprint * { transition: none !important; } }`}</style>
      <div style={{ width: "min(100%,23rem)", color: accent }}>
        <svg
          viewBox="0 0 320 144"
          aria-hidden="true"
          style={{ width: "100%", background: "#222027", borderRadius: 6 }}
        >
          <defs>
            <g id={id + "a"}>
              <rect width="320" height="144" fill="#f1dec6" />
              <circle cx="116" cy="72" r="83" fill={accent} />
              <circle cx="116" cy="72" r="44" fill="#222027" />
            </g>
            <g id={id + "b"}>
              <rect width="320" height="144" fill={accent} />
              {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                <path
                  key={i}
                  d={`M${i * 50 - 140} 155l146 -170`}
                  stroke="#353247"
                  strokeWidth="25"
                />
              ))}
            </g>
          </defs>
          {Array.from({ length: 20 }, (_, i) => {
            const phase = Math.min(
              1,
              Math.max(0, (angle * 1.35 - i * 1.8) / 100),
            );
            const width = Math.abs(Math.cos(phase * Math.PI));
            return (
              <svg
                key={i}
                x={i * 16 + (1 - width) * 8}
                width={16 * width}
                height="144"
                viewBox={`${i * 16} 0 16 144`}
                preserveAspectRatio="none"
              >
                <use href={"#" + id + (phase > 0.5 ? "b" : "a")} />
                <rect
                  x={i * 16}
                  width="16"
                  height="144"
                  fill="#17141a"
                  opacity={(1 - width) * 0.5}
                />
              </svg>
            );
          })}
        </svg>
        <label style={{ display: "grid", gap: 6, font: "13px system-ui" }}>
          {text}
          <input
            type="range"
            min="0"
            max="100"
            value={angle}
            onChange={(e) => setAngle(e.currentTarget.valueAsNumber)}
            style={{ width: "100%", accentColor: accent }}
          />
        </label>
      </div>
    </div>
  );
}
