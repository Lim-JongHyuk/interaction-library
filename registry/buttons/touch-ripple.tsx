"use client";

import { useRef, type MouseEventHandler } from "react";

interface TouchRippleProps {
  text?: string;
  duration?: number;
  accent?: string;
  onClick?: MouseEventHandler<HTMLButtonElement>;
}

export function TouchRipple({ text = "Send pulse", duration = 850, accent = "#adf3ff", onClick }: TouchRippleProps = {}) {
  const wave = useRef<HTMLSpanElement>(null);
  return (
    <button type="button" className="relative isolate overflow-hidden rounded-full border border-cyan-300/50 bg-[#123943] px-8 py-4 font-semibold text-cyan-50 shadow-lg active:bg-cyan-900"
      onClick={(event) => {
        onClick?.(event);
        const layer = wave.current;
        if (!layer || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const box = event.currentTarget.getBoundingClientRect();
        const x = event.detail ? event.clientX - box.left : box.width / 2;
        const y = event.detail ? event.clientY - box.top : box.height / 2;
        const radius = Math.hypot(Math.max(x, box.width - x), Math.max(y, box.height - y));
        layer.style.left = x + "px";
        layer.style.top = y + "px";
        layer.style.width = layer.style.height = 2 * radius + "px";
        layer.getAnimations().forEach((animation) => animation.cancel());
        layer.animate([
          { transform: "translate(-50%, -50%) scale(0)", opacity: .75 },
          { transform: "translate(-50%, -50%) scale(1)", opacity: 0 },
        ], { duration, easing: "ease-out" });
      }}>
      <span ref={wave} aria-hidden="true" className="pointer-events-none absolute -z-10 rounded-full opacity-0" style={{ backgroundColor: accent }} />
      {text}
    </button>
  );
}
