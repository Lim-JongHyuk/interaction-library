"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

export function EditionWall({ accent = "#e6a37c", gap = 6 } = {}) {
  const [offset, setOffset] = useState(0);
  const reduce = useReducedMotion();
  const art = [
    `repeating-radial-gradient(circle at 10% 90%,${accent} 0 7%,#263c45 8% 14%)`,
    "repeating-linear-gradient(55deg,#3e675e 0 12%,#d9d3a6 12.5% 23%)",
    `radial-gradient(ellipse at 65% 45%,#262e46 0 25%, transparent 26%),linear-gradient(35deg,${accent} 45%,#e6d8bf 46%)`,
    "repeating-radial-gradient(ellipse at 75% 10%,#5b4465 0 10%,#cbabc6 10.5% 16%)",
    `repeating-linear-gradient(-35deg,#1b4547 0 10%,${accent} 11% 24%)`,
    "radial-gradient(circle at 30% 65%,#f4c67e 0 18%,transparent 19%),linear-gradient(-45deg,#705373 50%,#34334b 51%)",
  ];
  return (
    <div className="w-full max-w-sm rounded-xl bg-[#e5dfd2] p-3 text-stone-900">
      <div
        className="grid grid-flow-dense grid-cols-3 auto-rows-[24px] sm:auto-rows-[28px]"
        style={{ gap }}
      >
        {art.map((_, index) => {
          const i = (index + offset) % art.length;
          return (
            <motion.div
              key={i}
              layout={!reduce}
              transition={{ type: "spring", stiffness: 280, damping: 30 }}
              className="relative overflow-hidden rounded-sm"
              style={{ gridRow: `span ${[3, 2, 3, 2, 3, 2][i]}`, background: art[i] }}
            >
              <span className="absolute bottom-1 left-1 bg-[#ede8da] px-1 font-mono text-[10px]">
                0{i + 1}
              </span>
            </motion.div>
          );
        })}
      </div>
      <button
        type="button"
        onClick={() => setOffset((offset + 1) % art.length)}
        className="mt-2 block w-full py-1 text-left font-mono text-xs"
      >
        ↻ Rearrange editions
      </button>
    </div>
  );
}
