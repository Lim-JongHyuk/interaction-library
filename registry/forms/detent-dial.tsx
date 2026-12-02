"use client";

// deps: React
import { useId, useRef, useState, type PointerEvent } from "react";

interface DetentDialProps {
  label?: string;
  accent?: string;
  increment?: "1%" | "5%" | "10%";
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  name?: string;
}

const sweep = 270;
const ticks = Array.from({ length: 41 }, (_, i) => i);

function bearing(event: PointerEvent<HTMLDivElement>) {
  const rect = event.currentTarget.getBoundingClientRect();
  const x = event.clientX - rect.left - rect.width / 2;
  const y = event.clientY - rect.top - rect.height / 2;
  if (Math.hypot(x, y) < rect.width * .085) return null;
  return Math.atan2(x, -y) * 180 / Math.PI;
}

export function DetentDial({
  label = "Dry / Wet", accent = "#d9562b", increment = "5%",
  value, defaultValue = 65, onValueChange, name,
}: DetentDialProps = {}) {
  const [internal, setInternal] = useState(defaultValue);
  const input = useRef<HTMLInputElement>(null);
  const drag = useRef<{ id: number; last: number; angle: number } | null>(null);
  const id = useId();
  const step = parseInt(increment, 10);
  const snap = (n: number) => Math.min(100, Math.max(0, Math.round(n / step) * step));
  const level = snap(value ?? internal);
  const angle = (level / 100 - .5) * sweep;

  function change(next: number) {
    const snapped = snap(next);
    if (snapped === level) return;
    if (value === undefined) setInternal(snapped);
    onValueChange?.(snapped);
  }

  function turn(event: PointerEvent<HTMLDivElement>, start: boolean) {
    if (!event.isPrimary || (start && event.button !== 0)) return;
    const current = bearing(event);
    if (current === null) return;
    if (start) {
      event.preventDefault();
      input.current?.focus({ preventScroll: true });
      event.currentTarget.setPointerCapture(event.pointerId);
      drag.current = { id: event.pointerId, last: current, angle: Math.min(sweep / 2, Math.max(-sweep / 2, current)) };
    }
    const gesture = drag.current;
    if (!gesture || gesture.id !== event.pointerId) return;
    // Unwrap the bearing at six o'clock so crossing the gap cannot jump 100%.
    const delta = (current - gesture.last + 540) % 360 - 180;
    gesture.angle = Math.min(sweep / 2, Math.max(-sweep / 2, gesture.angle + delta));
    gesture.last = current;
    change((gesture.angle / sweep + .5) * 100);
  }

  return (
    <div className="flex w-full max-w-[21rem] items-center justify-center gap-3 rounded-2xl border border-black/25 bg-[#d9d7ce] p-4 text-[#252624] shadow-lg">
      <div className="relative aspect-square w-[46%] max-w-32 shrink-0 cursor-grab touch-none select-none rounded-full focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[#45473f] active:cursor-grabbing"
        onPointerDown={e => turn(e, true)} onPointerMove={e => turn(e, false)}
        onLostPointerCapture={() => { drag.current = null; }}>
        <input ref={input} id={id} name={name} type="range" min={0} max={100} step={step}
          value={level} aria-valuetext={level + "%"} onChange={e => change(e.currentTarget.valueAsNumber)}
          className="pointer-events-none absolute inset-0 size-full opacity-0" />
        <svg viewBox="0 0 140 140" aria-hidden="true" className="pointer-events-none size-full">
          {ticks.map(i => <path key={i} transform={`rotate(${i / 40 * sweep - sweep / 2} 70 70)`}
            d={i % 5 === 0 ? "M70 6v10" : "M70 8v5"} strokeWidth={i % 5 === 0 ? 2 : 1}
            stroke={i * 2.5 <= level ? "#34362f" : "#92938b"} />)}
          <circle cx="70" cy="73" r="49" fill="#b1afa5" />
          <circle cx="70" cy="70" r="48" fill="#242621" />
          <circle cx="70" cy="70" r="44" fill="none" stroke="#83857a" strokeWidth="4" strokeDasharray="1 3" />
          <circle cx="70" cy="70" r="39" fill="#3c3e38" stroke="#171916" strokeWidth="2" />
          <g className="motion-safe:transition-transform motion-safe:duration-100" style={{ transformOrigin: "70px 70px", transform: `rotate(${angle}deg)` }}>
            <path d="M66.8 27.5h6.4v19h-6.4z" fill="#181914" />
            <path d="M68 28h4v16h-4z" fill={accent} />
          </g>
        </svg>
      </div>
      <div className="min-w-0 flex-1 border-l border-[#aaa99e] pl-4">
        <label htmlFor={id} className="block break-words font-mono text-xs font-semibold uppercase tracking-wider">{label}</label>
        <div aria-hidden="true" className="mt-2 flex items-baseline font-mono leading-none tabular-nums">
          <span className="text-4xl font-medium tracking-tighter">{level}</span><span className="ml-1 text-sm">%</span>
        </div>
        <div aria-hidden="true" className="mt-3 flex h-2 gap-0.5">
          {Array.from({ length: 12 }, (_, i) => <span key={i} className="flex-1" style={{ background: (i + 1) / 12 <= level / 100 ? accent : "#b4b3a9" }} />)}
        </div>
      </div>
    </div>
  );
}
