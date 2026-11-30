"use client";

import { useId } from "react";

export function RotatingSeal({ text = "ORBIT STUDIO  •  MOTION EDITION  •  ", period = 18, accent = "#ffc591" } = {}) {
  const ring = useId();
  return (
    <svg viewBox="0 0 180 180" role="img" aria-label={text || "Circular seal"} className="w-48 max-w-full" style={{ color: accent }}>
      <defs><path id={ring} d="M90 25a65 65 0 1 1 0 130a65 65 0 1 1 0 -130" /></defs>
      <circle cx="90" cy="90" r="84" fill="none" stroke="currentColor" strokeWidth=".8" />
      <circle cx="90" cy="90" r="54" fill="none" stroke="currentColor" strokeDasharray="1 4" />
      <g className="origin-center motion-safe:animate-spin" style={{ animationDuration: period + "s" }}>
        <text fill="currentColor" fontSize="14" fontWeight="600" textLength="401" lengthAdjust="spacingAndGlyphs">
          <textPath href={`#${ring}`}>{text}</textPath>
        </text>
      </g>
      <path d="M90 55Q92 88 125 90Q92 92 90 125Q88 92 55 90Q88 88 90 55" fill="currentColor" />
    </svg>
  );
}
