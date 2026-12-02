"use client";

// deps: React
import { useId, useLayoutEffect, useRef, useState, type CSSProperties } from "react";

interface Print {
  id: string;
  title: string;
  src?: string;
  alt?: string;
}

interface PrintLightboxProps {
  title?: string;
  columns?: number;
  duration?: number;
  items?: readonly Print[];
}

const studies: Print[] = [
  { id: "saddle", title: "Saddle" }, { id: "ripple", title: "Ripple" }, { id: "vault", title: "Vault" },
];
const papers = ["#ed9b73", "#b7b5de", "#c3d69b"];
const inks = ["#5b2618", "#393457", "#354329"];

function wireframe(kind: number) {
  function project(u: number, v: number) {
    const z = kind === 0 ? .68 * (u * u - v * v)
      : kind === 1 ? Math.cos(Math.hypot(u, v) * 5) * .56
      : Math.sqrt(Math.max(0, 1 - u * u)) * (1 - .36 * v * v);
    return (80 + 45 * u + 21 * v).toFixed(2) + " " + (88 + 18 * v - 11 * u - 46 * z).toFixed(2);
  }
  const paths: string[] = [];
  for (let line = 0; line <= 18; line++) {
    const fixed = line / 9 - 1;
    for (const along of ["u", "v"]) {
      const points = Array.from({ length: 45 }, (_, i) => {
        const t = i / 22 - 1;
        return (i ? "L" : "M") + (along === "u" ? project(t, fixed) : project(fixed, t));
      });
      paths.push(points.join(" "));
    }
  }
  return paths.join(" ");
}
const plates = studies.map((_, i) => wireframe(i));

function Artwork({ item, index, enlarged = false }: { item: Print; index: number; enlarged?: boolean }) {
  if (item.src) {
    // A standalone registry component also works outside a Next.js app.
    // eslint-disable-next-line @next/next/no-img-element
    return <img alt={enlarged ? item.alt ?? item.title : ""} src={item.src} loading={enlarged ? "eager" : "lazy"}
      className={"block aspect-[8/7] size-full " + (enlarged ? "object-contain" : "object-cover")} />;
  }
  const i = index % plates.length;
  return <svg viewBox="0 0 160 140" aria-hidden="true" className="block size-full">
    <rect width="160" height="140" fill={papers[i]} />
    <g fill="none" stroke={inks[i]}>
      <path d="M8 17V8h9m126 0h9v9m0 106v9h-9m-126 0H8v-9" strokeWidth=".8" opacity=".7" />
      <path d={plates[i]} strokeWidth=".65" strokeLinejoin="round" />
    </g>
  </svg>;
}

export function PrintLightbox({ title = "Surface proofs", columns = 3, duration = 300, items = studies }: PrintLightboxProps = {}) {
  const [selected, setSelected] = useState<string | null>(null);
  const [backwards, setBackwards] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const heading = useId();
  const index = items.findIndex(item => item.id === selected);
  const active = items[index];
  const isOpen = !!active;

  useLayoutEffect(() => {
    const modal = dialog.current;
    if (!modal) return;
    if (!isOpen) {
      if (modal.open) modal.close();
      return;
    }
    if (modal.open) return;
    modal.showModal();
    const thumb = opener.current?.getBoundingClientRect();
    if (!thumb || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = modal.getBoundingClientRect();
    const x = thumb.left + thumb.width / 2 - box.left - box.width / 2;
    const y = thumb.top + thumb.height / 2 - box.top - box.height / 2;
    const zoom = Math.min(1, thumb.width / box.width);
    const opening = modal.animate([
      { transform: `translate(${x}px,${y}px) scale(${zoom})`, opacity: .4 },
      { transform: "none", opacity: 1 },
    ], { duration, easing: "cubic-bezier(.2,.8,.2,1)" });
    return () => opening.cancel();
  }, [isOpen, duration]);

  function navigate(by: number) {
    if (items.length < 2) return;
    setBackwards(by < 0);
    setSelected(items[(index + by + items.length) % items.length].id);
  }

  return (
    <div className="w-full max-w-md rounded-xl border border-[#494a43] bg-[#282a26] p-3 text-[#eeeae0]">
      <div className="mb-3 flex items-baseline justify-between gap-2 border-b border-[#51514a] pb-2">
        <strong className="break-words font-serif text-lg leading-none">{title}</strong>
        <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider">{items.length} {items.length === 1 ? "plate" : "plates"}</span>
      </div>
      <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${Math.max(1, Math.min(6, items.length, Math.round(columns)))}, minmax(0, 1fr))` }}>
        {items.map((item, i) => <button type="button" key={item.id} aria-label={`Enlarge ${item.title}`} aria-haspopup="dialog"
          onClick={e => { opener.current = e.currentTarget; setSelected(item.id); }}
          className="group min-w-0 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
          <span className="block aspect-[8/7] overflow-hidden bg-[#181a17]">
            <span className="block size-full motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105">
              <Artwork item={item} index={i} />
            </span>
          </span>
          <span className="mt-1.5 block truncate text-xs" title={item.title}>{item.title}</span>
        </button>)}
      </div>
      <dialog ref={dialog} aria-labelledby={heading}
        onClose={e => { if (!e.currentTarget.open) { setSelected(null); opener.current?.focus({ preventScroll: true }); } }}
        onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
        onKeyDown={e => {
          if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
            e.preventDefault();
            navigate(e.key === "ArrowLeft" ? -1 : 1);
          }
        }}
        className="fixed inset-0 m-auto max-h-[92dvh] w-[min(92vw,36rem,90dvh)] overflow-auto overscroll-contain rounded-lg border border-white/20 bg-[#242621] p-0 text-[#eeeae0] shadow-2xl backdrop:bg-black/75">
        {active && <div className="p-3">
          <div className="flex items-center justify-between gap-2 pb-3">
            <h2 id={heading} className="min-w-0 break-words font-serif text-lg">{active.title}</h2>
            <button type="button" onClick={() => dialog.current?.close()} className="rounded border border-white/30 px-3 py-1.5 text-xs">Close</button>
          </div>
          <div className="overflow-hidden bg-[#191b18]">
            <div key={active.id} className="orbit-lightbox-print aspect-[8/7]"
              style={{ animationDuration: duration + "ms", "--entry-x": backwards ? "-6%" : "6%" } as CSSProperties}>
              <Artwork item={active} index={index} enlarged />
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between gap-2 font-mono text-xs">
            <button type="button" disabled={items.length < 2} onClick={() => navigate(-1)} className="rounded px-2 py-2 hover:bg-white/10 disabled:opacity-40">← Previous</button>
            <span aria-live="polite" aria-atomic="true"><span className="sr-only">{active.title}, </span>{index + 1} / {items.length}</span>
            <button type="button" disabled={items.length < 2} onClick={() => navigate(1)} className="rounded px-2 py-2 hover:bg-white/10 disabled:opacity-40">Next →</button>
          </div>
        </div>}
      </dialog>
      <style>{`
        @media (prefers-reduced-motion: no-preference) {
          @keyframes orbit-print-enter { from { transform: translateX(var(--entry-x)); opacity: .4; } }
          .orbit-lightbox-print { animation: orbit-print-enter ease-out both; }
        }
      `}</style>
    </div>
  );
}
