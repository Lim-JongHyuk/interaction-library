"use client";

import { useState } from "react";

export function ArchivePocket({ text = "Specimens", accent = "#edac61", spread = 15 } = {}) {
  const [open, setOpen] = useState(false);
  return (
    <button
      type="button"
      aria-expanded={open}
      aria-label={`${open ? "Close" : "Open"} ${text} folder`}
      onClick={() => setOpen(!open)}
      className="relative isolate mt-8 aspect-[1.6] w-56 max-w-[74%] text-left"
      style={{ perspective: 650 }}
    >
      <span className="absolute inset-0 rounded-xl brightness-75" style={{ background: accent }} />
      <span
        className="absolute -top-3 left-0 h-6 w-[42%] rounded-t-lg brightness-75"
        style={{ background: accent }}
      />
      {["01", "02", "03"].map((label, i) => (
        <span
          key={label}
          className="absolute inset-x-[9%] top-[6%] h-[76%] origin-bottom overflow-hidden rounded-md border border-black/10 p-2 font-mono text-xs text-zinc-800 shadow motion-safe:transition-transform motion-safe:duration-500"
          style={{
            background: ["#d8e5cc", "#efbd9d", "#f3ead6"][i],
            transform: open
              ? `translate(${(i - 1) * 16}%, -${38 + (i % 2) * 15}%) rotate(${(i - 1) * spread}deg)`
              : `translateY(${i * 4}%) rotate(${i - 1}deg)`,
          }}
        >
          {label}
          <i className="mt-2 block h-px w-3/4 bg-current opacity-40" />
          <i className="mt-1 block h-px w-1/2 bg-current opacity-40" />
        </span>
      ))}
      <span
        className="absolute inset-x-0 bottom-0 flex h-[82%] origin-bottom items-end rounded-xl border-t border-white/50 p-4 text-zinc-900 shadow-md motion-safe:transition-transform motion-safe:duration-500"
        style={{
          background: `linear-gradient(145deg,color-mix(in srgb,${accent},white 22%),${accent})`,
          transform: open ? "rotateX(-36deg)" : "rotateX(-6deg)",
        }}
      >
        <b className="break-all text-lg">{text}</b>
      </span>
    </button>
  );
}
