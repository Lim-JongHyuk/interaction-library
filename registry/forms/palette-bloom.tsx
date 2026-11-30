"use client";

import { useId, useRef, useState } from "react";

interface PaletteBloomProps {
  text?: string;
  radius?: number;
  onColorChange?: (color: string) => void;
}

export function PaletteBloom({
  text = "Ink palette",
  radius = 68,
  onColorChange,
}: PaletteBloomProps = {}) {
  const inks = [
    { name: "Citrus", hex: "#c1da73" },
    { name: "Clay", hex: "#dc8f6d" },
    { name: "Lilac", hex: "#c4a7dc" },
    { name: "Tide", hex: "#75bcb7" },
  ];
  const [chosen, setChosen] = useState(0);
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const id = useId();
  function close() {
    setOpen(false);
    toggle.current?.focus();
  }
  return (
    <div
      className="relative h-44 w-64 max-w-full"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          event.preventDefault();
          close();
        }
      }}
    >
      <button
        ref={toggle}
        type="button"
        aria-label={`${text}, ${inks[chosen].name}`}
        aria-controls={id}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 max-w-full items-center gap-2 rounded-full border border-white/25 bg-[#262528] px-4 py-2 text-sm text-white"
      >
        <i className="size-5 shrink-0 rounded-full" style={{ background: inks[chosen].hex }} />
        <span className="truncate">{text}</span>
      </button>
      <div id={id} role="group" aria-label="Inks" inert={!open}>
        {inks.map((ink, i) => {
          const angle = ((-158 + i * 45) * Math.PI) / 180;
          return (
            <button
              key={ink.name}
              type="button"
              aria-label={ink.name}
              aria-pressed={chosen === i}
              onClick={() => {
                setChosen(i);
                onColorChange?.(ink.hex);
                close();
              }}
              className="absolute bottom-7 left-[calc(50%-18px)] grid size-9 place-items-center rounded-full border border-white/50 text-zinc-900 shadow-lg motion-safe:transition-[transform,opacity] motion-safe:duration-300"
              style={{
                background: ink.hex,
                opacity: open ? 1 : 0,
                transform: open
                  ? `translate(${radius * Math.cos(angle)}px,${radius * Math.sin(angle) - 23}px) scale(1)`
                  : "scale(.5)",
                transitionDelay: open ? i * 30 + "ms" : "0ms",
              }}
            >
              {chosen === i ? "✓" : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}
