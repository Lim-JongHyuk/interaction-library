"use client";

import { useRef } from "react";

export function ShearPrint({ text = "LOW TIDE", accent = "#eab38a", strength = 1 } = {}) {
  const strips = useRef<HTMLSpanElement>(null);
  const previousX = useRef<number | null>(null);
  const image = `radial-gradient(circle at 68% 32%,#fff0ba 0 8%,transparent 8.5%),linear-gradient(155deg,transparent 0 48%,#344f53 48.5% 58%,transparent 58.5%),linear-gradient(203deg,transparent 0 44%,#647a72 44.5% 60%,transparent 60.5%),linear-gradient(174deg,${accent} 0 55%,#c8d2bd 56% 70%,#466978 70.5% 83%,#213e4a 84%)`;
  const count = 18;
  function shear(amount: number) {
    if (!strips.current || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    Array.from(strips.current.children).forEach((strip, i) => {
      strip.getAnimations().forEach((animation) => animation.cancel());
      strip.animate(
        [{ transform: `translateX(${Math.sin(i * 1.41) * amount}px)` }, { transform: "translateX(0)" }],
        { duration: 380 + i * 5, easing: "cubic-bezier(.15,.75,.3,1)" },
      );
    });
  }
  return (
    <button
      type="button"
      aria-label={`Distort print: ${text}`}
      onClick={() => shear(17 * strength)}
      onPointerMove={(event) => {
        const dx = event.clientX - (previousX.current ?? event.clientX);
        previousX.current = event.clientX;
        if (Math.abs(dx) > 0.5) shear(Math.max(-22, Math.min(22, dx)) * strength);
      }}
      onPointerLeave={() => {
        previousX.current = null;
      }}
      className="relative aspect-[1.65] w-full max-w-sm overflow-hidden rounded-sm border-[7px] border-[#eee4d0] bg-[#233e46] text-left shadow-lg"
    >
      <span
        ref={strips}
        aria-hidden="true"
        className="absolute -inset-x-[6%] inset-y-0 grid"
        style={{ gridTemplateRows: `repeat(${count},1fr)` }}
      >
        {Array.from({ length: count }, (_, i) => (
          <i
            key={i}
            style={{
              backgroundImage: image,
              backgroundSize: `100% ${count * 100}%`,
              backgroundPosition: `50% ${(100 * i) / (count - 1)}%`,
            }}
          />
        ))}
      </span>
      <span className="absolute bottom-2 left-3 font-serif text-2xl italic text-[#fff7e6]">{text}</span>
    </button>
  );
}
