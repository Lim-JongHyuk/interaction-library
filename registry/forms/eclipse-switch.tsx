"use client";

import { useState } from "react";

interface EclipseSwitchProps {
  accent?: string;
  text?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
}

export function EclipseSwitch({
  accent = "#97acf9",
  text = "Night mode",
  checked,
  defaultChecked = false,
  onCheckedChange,
}: EclipseSwitchProps = {}) {
  const [localChecked, setLocalChecked] = useState(defaultChecked);
  const night = checked ?? localChecked;
  return (
    <div
      className="mk-eclipseswitch"
      style={{ display: "grid", width: "100%", justifyItems: "center" }}
    >
      <style>{`@media (prefers-reduced-motion: reduce) { .mk-eclipseswitch * { transition: none !important; } }`}</style>
      <button
        type="button"
        role="switch"
        aria-checked={night}
        aria-label={text}
        onClick={() => {
          if (checked === undefined) setLocalChecked(!night);
          onCheckedChange?.(!night);
        }}
        style={{
          width: 136,
          height: 62,
          position: "relative",
          borderRadius: 40,
          border: "2px solid #ffffff65",
          overflow: "hidden",
          background: night ? "#202640" : accent,
          cursor: "pointer",
          transition: "background .55s",
        }}
      >
        <svg viewBox="0 0 132 58" width="100%" height="100%" aria-hidden="true">
          {[
            [18, 16],
            [32, 34],
            [51, 12],
            [60, 28],
          ].map(([x, y], i) => (
            <path
              key={x}
              d="M0 -3L1 -1 3 0 1 1 0 3 -1 1 -3 0 -1 -1Z"
              fill="#fff6dd"
              transform={`translate(${x} ${y})`}
              opacity={night ? 1 : 0}
              style={{ transition: `opacity .35s ${i * 0.04}s` }}
            />
          ))}
          <g
            style={{
              transform: `translateX(${night ? 76 : 0}px)`,
              transition: "transform .6s cubic-bezier(.22,.9,.24,1)",
            }}
          >
            <circle cx="28" cy="29" r="24" fill="none" stroke="#ffffff55" />
            <circle cx="28" cy="29" r="18" fill="#ffefbb" />
            <circle
              cx="37"
              cy="21"
              r="15"
              fill="#202640"
              style={{ opacity: night ? 1 : 0, transition: "opacity .45s" }}
            />
          </g>
        </svg>
      </button>
    </div>
  );
}
