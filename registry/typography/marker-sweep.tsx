"use client";

export function MarkerSweep({ text = "Make it move.", duration = 1.1, accent = "#d6f488" } = {}) {
  return (
    <span className="relative isolate inline-grid max-w-full break-words px-3 py-2 text-center font-serif text-4xl font-semibold italic text-zinc-950">
      <style>{`@keyframes orbitMarkerStroke { from { clip-path: inset(0 100% 0 0); } to { clip-path: inset(0); } }
        @media (prefers-reduced-motion: no-preference) { .orbit-marker-stroke { animation: orbitMarkerStroke ease-out both; } }`}</style>
      <span aria-hidden="true" className="absolute inset-0 -z-10 -rotate-2 bg-stone-200" />
      <svg aria-hidden="true" viewBox="0 0 200 40" preserveAspectRatio="none" className="orbit-marker-stroke absolute inset-x-0 top-[28%] -z-10 h-[62%] w-full" style={{ animationDuration: duration + "s" }}>
        <path d="M3 6L192 1 199 5 196 13 200 17 195 34 8 39 0 34 4 26 0 24Z" fill={accent} />
      </svg>
      {text}
    </span>
  );
}
