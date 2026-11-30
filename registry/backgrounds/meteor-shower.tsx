"use client";

import { useId } from "react";

export function MeteorShower({ count = 12, duration = 4, accent = "#8edcff" } = {}) {
  const gradient = useId();
  return (
    <svg aria-hidden="true" viewBox="0 0 600 320" preserveAspectRatio="xMidYMid slice" className="h-full min-h-44 w-full rounded-xl bg-[#091426]">
      <style>{`
        @keyframes orbitMeteorFlight { from { transform: translate(-195px,-100px); } to { transform: translate(570px,292px); } }
        @media (prefers-reduced-motion: no-preference) { .orbit-meteor-tail { animation: orbitMeteorFlight linear infinite; } }
      `}</style>
      <defs><linearGradient id={gradient}><stop stopColor={accent} stopOpacity="0" /><stop offset="1" stopColor={accent} /></linearGradient></defs>
      {Array.from({ length: 85 }, (_, i) => <circle key={i} cx={(i * 139) % 599} cy={(i * i * 17) % 319} r={i % 5 ? 0.8 : 1.4} fill="#ddeeff" opacity=".65" />)}
      {Array.from({ length: Math.min(32, Math.max(0, Math.round(count))) }, (_, i) => (
        <g key={i} transform={`translate(${i * 157 % 590 - 85} ${i * 97 % 350 - 45})`}>
          <g className="orbit-meteor-tail" style={{ animationDuration: duration + "s", animationDelay: -(i * .618 % 1) * duration + "s" }}>
            <path d="M-76 -39 L0 -2 L4 1 Z" fill={`url(#${gradient})`} />
            <circle r="1.8" fill="#eefaff" />
          </g>
        </g>
      ))}
    </svg>
  );
}
