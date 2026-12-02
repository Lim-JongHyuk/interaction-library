"use client";

// deps: motion
import { useRef, type CSSProperties } from "react";
import { useInView, useReducedMotion } from "motion/react";

const faces = 12;

export function TypeCylinder({
  text = "ROTARY",
  accent = "#f26b48",
  duration = 14,
  reverse = false,
} = {}) {
  const frame = useRef<HTMLDivElement>(null);
  const visible = useInView(frame);
  const reduce = useReducedMotion();
  const period = Math.max(1, duration);

  return (
    <div ref={frame} role="img" aria-label={text} className="w-full max-w-md select-none" style={{
      containerType: "inline-size", "--turn": period + "s", "--direction": reverse ? "reverse" : "normal",
      "--running": visible && !reduce ? "running" : "paused",
    } as CSSProperties}>
      <style>{`
        @keyframes orbit-type-cylinder { from { transform: rotateX(-8deg); } to { transform: rotateX(352deg); } }
        @keyframes orbit-type-cylinder-shade { 0%,100% { opacity: 0; } 25%,75% { opacity: .65; } 50% { opacity: .85; } }
        .orbit-type-cylinder-drum { transform: rotateX(-8deg); transform-style: preserve-3d; }
        @media (prefers-reduced-motion: no-preference) {
          .orbit-type-cylinder-drum { animation: orbit-type-cylinder var(--turn) linear infinite var(--direction) var(--running); }
          .orbit-type-cylinder-shade { animation: orbit-type-cylinder-shade var(--turn) linear infinite var(--direction) var(--running); }
        }
      `}</style>
      <div aria-hidden="true" className="relative overflow-hidden" style={{ height: "49cqw", perspective: "155cqw" }}>
        <div className="orbit-type-cylinder-drum absolute inset-x-[10%] top-1/2">
          {Array.from({ length: faces }, (_, i) => (
            <div key={i} className="absolute inset-x-0" style={{
              // Half a face spans radius × tan(pi / 12). Slight overlap conceals subpixel seams.
              height: "11.4cqw", top: "-5.7cqw", backfaceVisibility: "hidden",
              transform: `rotateX(${i * 360 / faces}deg) translateZ(21cqw)`,
              background: i % 3 === 0 ? accent : "#e8e5da",
            }}>
              <svg viewBox="0 0 480 64" preserveAspectRatio="none" className="block size-full">
                <path d="M8 0V64M472 0V64" stroke="#282623" strokeOpacity=".32" />
                <text x="240" y="54" textAnchor="middle" textLength="433" lengthAdjust="spacingAndGlyphs"
                  fontFamily="system-ui, sans-serif" fontWeight="900" fontSize="63" fill="#201f20">{text}</text>
              </svg>
              <span className="orbit-type-cylinder-shade absolute inset-0 bg-black" style={{
                opacity: .65 * (1 - Math.max(0, Math.cos(i * 2 * Math.PI / faces))),
                animationDelay: -period * (reverse ? (faces - i) % faces : i) / faces + "s",
              }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
