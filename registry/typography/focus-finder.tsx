"use client";

import { useId, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

export function FocusFinder({ text = "Beyond the frame", blur = 3, accent = "#cbef7d" } = {}) {
  const [active, setActive] = useState(0);
  const words = text.trim().split(/\s+/).filter(Boolean);
  const selected = Math.min(active, words.length - 1);
  const group = useId();
  const reduce = useReducedMotion();
  return (
    <div aria-label="Word focus" className="flex max-w-full flex-wrap justify-center gap-2">
      {words.map((word, i) => (
        <button
          type="button"
          key={i}
          aria-pressed={i === selected}
          onFocus={() => setActive(i)}
          onPointerEnter={() => setActive(i)}
          onClick={() => setActive(i)}
          className="relative break-all px-2 py-1 text-3xl font-semibold tracking-tighter sm:text-5xl"
        >
          <span
            className="block motion-safe:transition-[filter]"
            style={{ filter: !reduce && i !== selected ? `blur(${blur}px)` : undefined }}
          >
            {word}
          </span>
          {i === selected && (
            <motion.span
              layoutId={group}
              aria-hidden="true"
              transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 360, damping: 32 }}
              className="pointer-events-none absolute inset-0"
              style={{ color: accent }}
            >
              {[
                "left-0 top-0 border-l-2 border-t-2",
                "right-0 top-0 border-r-2 border-t-2",
                "bottom-0 left-0 border-b-2 border-l-2",
                "bottom-0 right-0 border-b-2 border-r-2",
              ].map((corner) => (
                <i key={corner} className={`absolute size-2.5 ${corner}`} />
              ))}
            </motion.span>
          )}
        </button>
      ))}
    </div>
  );
}
