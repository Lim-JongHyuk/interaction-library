"use client";

export function RadialGauge({ value = 72, thickness = 8, accent = "#c6f68d" } = {}) {
  const progress = Math.min(100, Math.max(0, value));
  return (
    <div role="progressbar" aria-label="Progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}
      className="relative grid aspect-square w-48 max-w-full place-items-center">
      <svg viewBox="0 0 160 160" aria-hidden="true" className="absolute inset-0 size-full">
        {Array.from({ length: 48 }, (_, i) => (
          <path key={i} d="M80 3v4" transform={`rotate(${i * 7.5} 80 80)`} stroke="currentColor" opacity=".35" />
        ))}
        <circle cx="80" cy="80" r="61" fill="none" stroke="currentColor" strokeOpacity=".12" strokeWidth={thickness} />
        <circle cx="80" cy="80" r="61" transform="rotate(-90 80 80)" fill="none" stroke={accent}
          strokeWidth={thickness} strokeLinecap="round" pathLength="100" strokeDasharray="100" strokeDashoffset={100 - progress}
          className="orbit-gauge-fill motion-safe:transition-[stroke-dashoffset] motion-safe:duration-700" />
      </svg>
      <style>{`@media (prefers-reduced-motion: no-preference) { @starting-style { .orbit-gauge-fill { stroke-dashoffset: 100; } } }`}</style>
      <span aria-hidden="true" className="font-mono text-4xl font-semibold tabular-nums">{progress}<small className="ml-1 text-base">%</small></span>
    </div>
  );
}
