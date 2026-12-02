"use client";

// deps: React
import { useId, useRef, useState, type PointerEvent } from "react";

interface SlideLatchProps {
  label?: string;
  confirmedLabel?: string;
  accent?: string;
  threshold?: number;
  onConfirm?: () => void;
}

export function SlideLatch({
  label = "Slide to publish", confirmedLabel = "Published",
  accent = "#bcea89", threshold = .85, onConfirm,
}: SlideLatchProps = {}) {
  const [phase, setPhase] = useState<"idle" | "armed" | "done">("idle");
  const [progress, setProgress] = useState(0);
  const [dragging, setDragging] = useState(false);
  const rail = useRef<HTMLSpanElement>(null);
  const gesture = useRef<{ id: number; x: number; travel: number; moved: boolean } | null>(null);
  const ignoreClick = useRef(false);
  const hint = useId();
  const done = phase === "done";
  const position = done ? 1 : progress;
  const caption = done ? confirmedLabel : phase === "armed" ? "Confirm?" : label;

  function confirm() {
    if (done) return;
    setPhase("done");
    onConfirm?.();
  }

  function cancel() {
    gesture.current = null;
    setDragging(false);
    setProgress(0);
    setPhase(current => current === "done" ? current : "idle");
  }

  function move(event: PointerEvent<HTMLButtonElement>, release: boolean) {
    const active = gesture.current;
    if (!active || event.pointerId !== active.id) return;
    const dx = event.clientX - active.x;
    active.moved ||= Math.abs(dx) >= 5;
    const distance = Math.max(0, Math.min(1, dx / active.travel));
    if (!release) {
      if (active.moved) {
        setPhase("idle");
        setProgress(distance);
      }
      return;
    }
    const box = event.currentTarget.getBoundingClientRect();
    const inside = event.clientY >= box.top && event.clientY <= box.bottom;
    ignoreClick.current = active.moved || !inside;
    gesture.current = null;
    setDragging(false);
    setProgress(0);
    if (inside && active.moved && distance >= threshold) confirm();
    else if (ignoreClick.current) setPhase("idle");
  }

  return (
    <div className="w-full max-w-xs">
      <p id={hint} className="sr-only">Drag right and release, or activate twice to confirm. Escape cancels.</p>
      <button type="button" aria-describedby={hint} aria-disabled={done}
        className="relative block min-h-16 w-full touch-pan-y select-none overflow-hidden rounded-full border border-[#61665b] bg-[#292d27] px-16 py-3 text-center text-sm font-semibold text-[#edf2e6] shadow-inner focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
        onPointerDown={e => {
          if (done || !e.isPrimary || e.button !== 0 || !rail.current) return;
          ignoreClick.current = false;
          gesture.current = { id: e.pointerId, x: e.clientX, travel: Math.max(1, rail.current.offsetWidth), moved: false };
          e.currentTarget.setPointerCapture(e.pointerId);
          setDragging(true);
        }}
        onPointerMove={e => move(e, false)} onPointerUp={e => move(e, true)}
        onLostPointerCapture={() => { if (gesture.current) { ignoreClick.current = true; cancel(); } }}
        onPointerCancel={cancel} onBlur={cancel}
        onKeyDown={e => {
          if (e.key === "Escape") { ignoreClick.current = true; cancel(); }
          if (e.repeat && (e.key === "Enter" || e.key === " ")) e.preventDefault();
        }}
        onClick={e => {
          if (done || (e.detail > 0 && ignoreClick.current)) return;
          if (phase === "armed") confirm();
          else setPhase("armed");
        }}>
        <span aria-hidden="true" className="pointer-events-none absolute inset-[5px] rounded-full border border-white/10"
          style={{ backgroundImage: "repeating-linear-gradient(115deg, transparent 0 6px, #ffffff09 6px 7px)" }} />
        <span aria-hidden="true" className={"pointer-events-none absolute inset-[6px] origin-left rounded-full " + (dragging ? "" : "motion-safe:transition-transform motion-safe:duration-300")}
          style={{ backgroundColor: accent, opacity: .13, transform: `scaleX(${position})` }} />
        <span aria-hidden="true" className="pointer-events-none absolute right-3 top-1/2 h-7 w-4 -translate-y-1/2 rounded-r-full border-y-2 border-r-2 border-[#838b7b]" />
        <span className="relative break-words" aria-live="polite">{caption}</span>
        <span ref={rail} aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-2 right-14">
          <span className={"absolute top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full border border-black/20 text-[#242722] shadow-md " + (dragging ? "" : "motion-safe:transition-[left] motion-safe:duration-300 motion-safe:ease-out")}
            style={{ left: `${position * 100}%`, background: accent, color: "black" }}>
            <svg viewBox="0 0 24 24" fill="none" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="size-7 rounded-full bg-white/70 p-1" stroke="currentColor">
              <path d={done ? "m5 12 4 4 10-10" : "M4 12h15m-6-6 6 6-6 6"} />
            </svg>
          </span>
        </span>
      </button>
    </div>
  );
}
