"use client";

import { useState } from "react";
import { motion, useReducedMotion, useSpring } from "motion/react";

export function MagneticBookmark({ strength = 0.35, accent = "#ffe3a3" } = {}) {
  const [saved, setSaved] = useState(false);
  const reduced = useReducedMotion();
  const x = useSpring(0, { stiffness: 240, damping: 19 });
  const y = useSpring(0, { stiffness: 240, damping: 19 });
  function release() { x.set(0); y.set(0); }
  return (
    <div className="grid size-44 max-w-full place-items-center rounded-full border border-dashed border-stone-500/50"
      onPointerMove={(event) => {
        if (reduced || event.pointerType === "touch") return;
        const box = event.currentTarget.getBoundingClientRect();
        x.set((event.clientX - box.left - box.width / 2) * strength);
        y.set((event.clientY - box.top - box.height / 2) * strength);
      }} onPointerLeave={release} onPointerCancel={release}>
      <motion.button type="button" aria-label="Bookmark" aria-pressed={saved} onClick={() => setSaved(!saved)}
        onFocus={release} style={{ x: reduced ? 0 : x, y: reduced ? 0 : y, color: accent }}
        className="grid size-20 place-items-center rounded-full border border-current bg-[#302b25] shadow-xl">
        <svg viewBox="0 0 24 24" aria-hidden="true" className="size-8" fill={saved ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.6">
          <path d="M6 4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17l-6-4-6 4z" />
        </svg>
      </motion.button>
    </div>
  );
}
