"use client";

export function FoilImpression({ text = "ALLOY", accent = "#cfb1ed", period = 6 } = {}) {
  return (
    <div className="grid w-full place-items-center overflow-hidden py-6">
      <style>{`@keyframes orbitFoilPolish { from { background-position: 0% 50%, 75% 0% } to { background-position: 100% 50%, 25% 100% } }
        @media(prefers-reduced-motion:no-preference) { .orbit-foil-word { animation: orbitFoilPolish ease-in-out infinite alternate } }`}</style>
      <strong
        className="orbit-foil-word max-w-full break-all text-center font-black leading-tight tracking-[-.075em] text-transparent"
        style={{
          fontSize: `clamp(2rem, ${Math.min(16, 62 / Math.max(1, text.length))}vw, 6rem)`,
          backgroundImage: `repeating-linear-gradient(118deg,#241d30 0%,${accent} 12%,white 17%,#42364b 22%,${accent} 29%,#262332 38%),repeating-radial-gradient(ellipse at 25% -40%,#999 3%,#25213e 16%,white 22%,#888 35%)`,
          backgroundSize: "240% 100%, 140% 200%",
          backgroundBlendMode: "hard-light",
          backgroundClip: "text",
          WebkitTextStroke: ".6px " + accent,
          animationDuration: period + "s",
        }}
      >
        {text}
      </strong>
    </div>
  );
}
