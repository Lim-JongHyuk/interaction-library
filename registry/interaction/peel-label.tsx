"use client";

import { useState } from "react";

export function PeelLabel({ text = "FIELD NOTES", accent = "#ffd268", fold = 48 } = {}) {
  const [peeled, setPeeled] = useState(false);
  const [hovered, setHovered] = useState(false);
  const edge = peeled ? fold : hovered ? (13 + fold) / 2 : 13;
  return (
    <button
      type="button"
      aria-label={`Peel ${text || "label"}`}
      aria-pressed={peeled}
      onClick={() => setPeeled(!peeled)}
      onPointerEnter={(e) => setHovered(e.pointerType === "mouse")}
      onPointerLeave={() => setHovered(false)}
      className="relative isolate aspect-[1.4] w-56 max-w-full -rotate-6 rounded-2xl bg-zinc-800 shadow-2xl"
    >
      <span aria-hidden="true" className="absolute bottom-3 right-4 font-mono text-lg text-zinc-200">
        ✳
      </span>
      <span
        className="absolute inset-0 grid place-content-center gap-2 rounded-2xl text-zinc-950 motion-safe:transition-[clip-path] motion-safe:duration-300"
        style={{
          background: accent,
          clipPath: `polygon(0 0,100% 0,100% ${100 - edge}%,${100 - edge}% 100%,0 100%)`,
        }}
      >
        <span aria-hidden="true" className="mx-auto text-3xl">
          ✷
        </span>
        <b className="max-w-44 break-words border-y-2 py-1 text-xl tracking-tight">{text}</b>
      </span>
      <span
        aria-hidden="true"
        className="absolute bottom-0 right-0 motion-safe:transition-[width,height] motion-safe:duration-300"
        style={{
          width: edge + "%",
          height: edge + "%",
          background: "linear-gradient(130deg,#fcf3dd 5%,#c1b5a2 43%,#746d64 62%)",
          clipPath: "polygon(100% 0,0 100%,12% 20%)",
        }}
      />
    </button>
  );
}
