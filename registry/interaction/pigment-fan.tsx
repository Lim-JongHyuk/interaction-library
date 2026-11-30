"use client";

import { useState } from "react";

export function PigmentFan({ accent = "#f09779", text = "Pigment" } = {}) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="mk-pigmentfan"
      style={{ display: "grid", width: "100%", justifyItems: "center" }}
    >
      <style>{`@media (prefers-reduced-motion: reduce) { .mk-pigmentfan * { transition: none !important; } }`}</style>
      <button
        type="button"
        aria-label={text}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        style={{
          width: "min(100%,20rem)",
          height: 196,
          position: "relative",
          cursor: "pointer",
          background: "transparent",
          border: 0,
        }}
      >
        {Array.from({ length: 6 }, (_, i) => (
          <span
            key={i}
            aria-hidden="true"
            style={{
              position: "absolute",
              left: "calc(50% - 33px)",
              bottom: 22,
              width: 66,
              height: 148,
              borderRadius: 7,
              border: "1px solid #fff7",
              background: `linear-gradient(to bottom, color-mix(in srgb, ${accent} ${48 + i * 9}%, white) 0 52%, color-mix(in srgb, ${accent} ${55 + i * 5}%, #28242b) 52% 76%, #eee8da 76%)`,
              transformOrigin: "50% 88%",
              transform: `rotate(${(i - 2.5) * (open ? 24 : 3.7)}deg)`,
              transition: `transform .65s cubic-bezier(.2,.82,.2,1) ${i * 0.019}s`,
              boxShadow: "0 2px 8px #0004",
            }}
          >
            <span
              style={{
                position: "absolute",
                bottom: 13,
                left: 28,
                width: 10,
                height: 10,
                borderRadius: "50%",
                background: "#404044",
                border: "2px solid #aaa498",
              }}
            />
          </span>
        ))}
      </button>
    </div>
  );
}
