"use client";

export function ArcFrame({ text = "High voltage", accent = "#a8a3ff", period = 2.4 } = {}) {
  const outline = (layer: number) =>
    Array.from({ length: 224 }, (_, i) => {
      const a = (i * 2 * Math.PI) / 224;
      const jitter = 1.9 * Math.sin(47 * a + layer) + 1.4 * Math.sin(79 * a + 3 * layer);
      const axis = (v: number) => Math.sign(v) * Math.pow(Math.abs(v), 0.27);
      return `${i ? "L" : "M"}${(160 + (145 + jitter) * axis(Math.cos(a))).toFixed(2)} ${(85 + (68 + jitter) * axis(Math.sin(a))).toFixed(2)}`;
    }).join(" ") + " Z";
  return (
    <div className="relative grid aspect-[320/170] w-full max-w-sm place-items-center rounded-2xl bg-[#171222] text-zinc-100">
      <style>{`@keyframes orbitArcRace {to {stroke-dashoffset:-100}}
        @media(prefers-reduced-motion:no-preference){.orbit-arc-strand{animation:orbitArcRace linear infinite}}`}</style>
      <svg
        aria-hidden="true"
        className="absolute inset-0 size-full"
        viewBox="0 0 320 170"
        style={{ color: accent }}
      >
        <path d={outline(0)} fill="none" stroke="currentColor" opacity=".5" />
        {[1, 2].map((layer) => (
          <path
            key={layer}
            className="orbit-arc-strand"
            d={outline(layer)}
            fill="none"
            stroke="currentColor"
            strokeWidth={1.4}
            pathLength="100"
            strokeDasharray="18 4 2 29 6 41"
            strokeDashoffset={layer * 36}
            style={{
              filter: "drop-shadow(0 0 2px currentColor)",
              animationDuration: period * layer + "s",
              animationDirection: layer === 1 ? "normal" : "reverse",
            }}
          />
        ))}
      </svg>
      <strong className="max-w-[78%] break-words text-center font-serif text-3xl italic">{text}</strong>
    </div>
  );
}
