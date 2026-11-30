"use client";

import type { CSSProperties } from "react";

export function DigitReel({ value = 247, digits = 4, duration = 0.8 } = {}) {
  const reading = String(Math.max(0, Math.round(value))).padStart(Math.min(12, Math.max(1, digits)), "0");
  return (
    <span className="inline-flex max-w-full gap-1 rounded-xl border border-zinc-700 bg-zinc-950 p-2 text-4xl font-semibold text-amber-200">
      <span className="sr-only">{reading}</span>
      <style>{`
        .orbit-digit-strip { translate: 0 var(--reel-position); }
        @media (prefers-reduced-motion: no-preference) {
          .orbit-digit-strip { transition: translate var(--reel-duration) ease-out; }
          @starting-style { .orbit-digit-strip { translate: 0 0; } }
        }
      `}</style>
      {Array.from(reading, (digit, i) => (
        <span key={reading.length - i} aria-hidden="true" className="h-[1.25em] overflow-hidden rounded-md bg-zinc-800 px-1 font-mono">
          <span className="orbit-digit-strip flex flex-col"
            style={{ "--reel-position": -Number(digit) * 10 + "%", "--reel-duration": duration + "s" } as CSSProperties}>
            {Array.from("0123456789", (n) => <span key={n} className="h-[1.25em] leading-[1.25]">{n}</span>)}
          </span>
        </span>
      ))}
    </span>
  );
}
