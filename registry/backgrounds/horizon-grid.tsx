"use client";

import type { CSSProperties } from "react";

export function HorizonGrid({ spacing = 44, duration = 2, accent = "#dc82ff" } = {}) {
  return (
    <div aria-hidden="true" className="relative isolate h-full min-h-44 w-full overflow-hidden rounded-xl"
      style={{ background: "linear-gradient(#0c122b 10%, #42204b 48%, #d36775 55%, #27182f 57%, #110f21)" }}>
      <style>{`
        @keyframes orbitHorizonTravel { to { background-position-y: var(--orbit-grid-spacing); } }
        @media (prefers-reduced-motion: no-preference) { .orbit-horizon-plane { animation: orbitHorizonTravel linear infinite; } }
      `}</style>
      <div className="absolute bottom-[45%] left-1/2 aspect-square h-[30%] -translate-x-1/2 rounded-full" style={{
        background: "linear-gradient(#ffe0a1,#ff986d)", maskImage: "linear-gradient(black 52%,transparent 52% 56%,black 56% 68%,transparent 68% 74%,black 74% 84%,transparent 84% 91%,black 91%)",
      }} />
      <div className="absolute inset-x-0 bottom-0 h-[45%] overflow-hidden" style={{ perspective: 85 }}>
        <div className="orbit-horizon-plane absolute -inset-x-full -top-full h-[280%]" style={{
          "--orbit-grid-spacing": spacing + "px", transform: "rotateX(65deg)", backgroundSize: `${spacing}px ${spacing}px`,
          animationDuration: duration + "s", backgroundImage: `linear-gradient(${accent} 1px,transparent 1px),linear-gradient(90deg,${accent} 1px,transparent 1px)`,
        } as CSSProperties} />
      </div>
    </div>
  );
}
