"use client";

import { useState } from "react";

export function ProofSequence({ accent = "#8ee2c3", text = "Print proof" } = {}) {
  const [step, setStep] = useState(0);
  const stages = ["Prepare stock", "Register ink", "Inspect proof"];
  return (
    <div className="w-full max-w-sm rounded-xl border border-white/15 bg-[#182420] p-5 text-zinc-100">
      <div className="mb-4 flex items-center justify-between gap-2">
        <b>{text}</b>
        <span className="font-mono text-xs">
          {step + 1} / {stages.length}
        </span>
      </div>
      <div className="relative flex justify-between">
        <div className="absolute inset-x-3 top-1/2 h-px bg-zinc-600">
          <i
            className="block h-full origin-left motion-safe:transition-transform motion-safe:duration-300"
            style={{ background: accent, transform: `scaleX(${step / (stages.length - 1)})` }}
          />
        </div>
        {stages.map((label, i) => (
          <button
            key={label}
            type="button"
            aria-label={label}
            aria-current={step === i ? "step" : undefined}
            onClick={() => setStep(i)}
            className="relative grid size-8 place-items-center rounded-full border border-zinc-500 font-mono text-xs"
            style={{
              background: i <= step ? accent : "#182420",
              color: i <= step ? "#112019" : "white",
            }}
          >
            {i < step ? "✓" : i + 1}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="mt-5 overflow-hidden">
        <strong key={step} className="orbit-proof-title block text-2xl tracking-tight">
          {stages[step]}
        </strong>
      </p>
      <style>{`@media(prefers-reduced-motion:no-preference){@keyframes orbitProofEnter{from{transform:translateY(70%);opacity:0}}.orbit-proof-title{animation:orbitProofEnter .3s ease-out}}`}</style>
      <div className="mt-4 flex justify-between text-sm">
        <button
          type="button"
          disabled={step === 0}
          onClick={() => setStep(step - 1)}
          className="px-2 py-1 disabled:opacity-35"
        >
          Back
        </button>
        <button
          type="button"
          onClick={() => setStep((step + 1) % stages.length)}
          className="rounded-md border px-3 py-1"
          style={{ color: accent }}
        >
          {step === stages.length - 1 ? "Restart" : "Next →"}
        </button>
      </div>
    </div>
  );
}
