"use client";

import { useId, useState } from "react";

interface TensionFaderProps {
  accent?: string;
  text?: string;
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
}

export function TensionFader({
  accent = "#b9b0ff",
  text = "Gain",
  value: controlled,
  defaultValue = 62,
  onValueChange,
}: TensionFaderProps = {}) {
  const [internal, setInternal] = useState(defaultValue);
  const value = Math.min(100, Math.max(0, Math.round(controlled ?? internal)));
  const [pull, setPull] = useState(0);
  const id = useId();
  return (
    <div className="w-full max-w-xs rounded-2xl border border-white/15 bg-[#24232e] p-6 text-white">
      <label htmlFor={id} className="flex justify-between font-mono text-sm">
        <span>{text}</span>
        <span>{value}%</span>
      </label>
      <div className="relative mt-4 flex h-12 items-center">
        <div
          aria-hidden="true"
          className="orbit-tension-track relative h-4 w-full overflow-hidden rounded-full bg-[#484555] motion-safe:transition-transform motion-safe:duration-150 motion-reduce:transform-none!"
          style={{
            transformOrigin: pull < 0 ? "right" : "left",
            transform: `scale(${1 + Math.abs(pull)},${1 - Math.abs(pull)})`,
          }}
        >
          <div className="h-full rounded-full" style={{ width: value + "%", background: accent }} />
        </div>
        <input
          id={id}
          type="range"
          min="0"
          max="100"
          value={value}
          aria-valuetext={value + " percent"}
          className="absolute inset-0 h-full w-full cursor-ew-resize touch-none opacity-0"
          onChange={(e) => {
            const next = e.currentTarget.valueAsNumber;
            if (controlled === undefined) setInternal(next);
            onValueChange?.(next);
          }}
          onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)}
          onPointerMove={(e) => {
            if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
            const rect = e.currentTarget.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const overflow = x < 0 ? x : Math.max(0, x - rect.width);
            setPull(Math.tanh(overflow / 80) * 0.15);
          }}
          onLostPointerCapture={() => setPull(0)}
        />
        <style>{`div:has(> input:focus-visible) > .orbit-tension-track { outline:2px solid currentColor; outline-offset:4px }`}</style>
      </div>
      <div aria-hidden="true" className="flex justify-between font-mono text-[10px] text-zinc-300">
        {["0", "25", "50", "75", "100"].map((n) => (
          <span key={n}>{n}</span>
        ))}
      </div>
    </div>
  );
}
