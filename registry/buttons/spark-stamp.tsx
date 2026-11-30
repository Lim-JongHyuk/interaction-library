"use client";

import { useRef, type MouseEvent } from "react";

interface SparkStampProps {
  text?: string;
  accent?: string;
  rays?: number;
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
}

export function SparkStamp({
  text = "Imprint",
  accent = "#ffb576",
  rays = 12,
  onClick,
}: SparkStampProps = {}) {
  const field = useRef<HTMLSpanElement>(null);
  function burst(event: MouseEvent<HTMLButtonElement>) {
    onClick?.(event);
    const host = field.current;
    if (!host || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = event.currentTarget.getBoundingClientRect();
    host.style.left = (event.detail ? event.clientX - box.left : box.width / 2) + "px";
    host.style.top = (event.detail ? event.clientY - box.top : box.height / 2) + "px";
    Array.from(host.children).forEach((spark, i) => {
      spark.getAnimations().forEach((animation) => animation.cancel());
      const angle = (i * 360) / host.childElementCount;
      const ray = `rotate(${angle}deg) translateX`;
      spark.animate(
        [
          { transform: ray + "(5px) scaleX(.3)", opacity: 1 },
          { transform: ray + `(${38 + (i % 3) * 11}px) scaleX(.9)`, opacity: 0 },
        ],
        { duration: 520 + (i % 3) * 70, easing: "cubic-bezier(.12,.6,.35,1)" },
      );
    });
  }
  return (
    <button
      type="button"
      onClick={burst}
      className="relative rounded-md border-2 bg-[#2e201e] px-9 py-3 font-mono text-lg font-bold shadow-[3px_3px_0_currentColor] active:translate-y-px"
      style={{ color: accent }}
    >
      {text}
      <span ref={field} aria-hidden="true" className="pointer-events-none absolute">
        {Array.from({ length: Math.max(1, Math.min(32, rays)) }, (_, i) => (
          <i key={i} className="absolute h-[2px] w-3 origin-left rounded bg-current opacity-0" />
        ))}
      </span>
    </button>
  );
}
