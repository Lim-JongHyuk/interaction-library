"use client";

// deps: React
import { useState } from "react";

interface Flow {
  from: string;
  to: string;
  value: number;
}

interface FlowRibbonsProps {
  title?: string;
  sourceLabel?: string;
  targetLabel?: string;
  accent?: string;
  flows?: readonly Flow[];
}

const traffic: Flow[] = [
  { from: "Search", to: "Docs", value: 72 }, { from: "Search", to: "Studio", value: 24 },
  { from: "Direct", to: "Studio", value: 40 }, { from: "Direct", to: "Install", value: 32 },
  { from: "Referral", to: "Docs", value: 16 }, { from: "Referral", to: "Install", value: 24 },
];
const format = new Intl.NumberFormat("en", { maximumSignificantDigits: 5 });

function layout(flows: readonly Flow[]) {
  const sources = new Map<string, number>();
  const targets = new Map<string, number>();
  const amounts = new Map<string, Map<string, number>>();
  for (const { from, to, value } of flows) {
    if (!from || !to || !Number.isFinite(value) || value <= 0) continue;
    sources.set(from, (sources.get(from) ?? 0) + value);
    targets.set(to, (targets.get(to) ?? 0) + value);
    const routes = amounts.get(from) ?? new Map<string, number>();
    routes.set(to, (routes.get(to) ?? 0) + value);
    amounts.set(from, routes);
  }

  const height = 46 * Math.max(1, sources.size, targets.size);
  const slot = (totals: Map<string, number>) => height / totals.size;
  const scale = Math.min(...[sources, targets].flatMap(totals =>
    Array.from(totals.values(), total => (slot(totals) - 10) / total)));
  function nodes(totals: Map<string, number>) {
    return Array.from(totals, ([name, total], i) => {
      const mid = (i + .5) * slot(totals);
      return { name, total, top: mid - total * scale / 2, size: total * scale };
    });
  }
  const left = nodes(sources);
  const right = nodes(targets);
  const offsets = right.map(node => node.top);
  const bands = left.flatMap((source, color) => {
    let start = source.top;
    return right.flatMap((target, i) => {
      const value = amounts.get(source.name)?.get(target.name);
      if (!value) return [];
      const end = offsets[i], size = value * scale;
      const path = `M0 ${start} C108 ${start} 108 ${end} 216 ${end} v${size} C108 ${end + size} 108 ${start + size} 0 ${start + size} Z`;
      const center = `M0 ${start + size / 2} C108 ${start + size / 2} 108 ${end + size / 2} 216 ${end + size / 2}`;
      start += size;
      offsets[i] += size;
      return [{ from: source.name, to: target.name, color, path, center }];
    });
  });
  return { height, left, right, bands, amounts };
}

export function FlowRibbons({
  title = "Visitor paths", sourceLabel = "Arrival", targetLabel = "Destination",
  accent = "#a8d991", flows = traffic,
}: FlowRibbonsProps = {}) {
  const [selected, setSelected] = useState<string | null>(null);
  const { height, left, right, bands, amounts } = layout(flows);
  const routes = selected === null ? undefined : amounts.get(selected);
  const palette = [accent, "#bea3eb", "#eea278", "#8bcad9", "#e6cc72"];
  const total = left.reduce((sum, item) => sum + item.total, 0);

  return (
    <div className="w-full max-w-lg rounded-xl border border-white/15 bg-[#202320] p-3 text-[#eef1e9] sm:p-4">
      <header className="mb-3 flex items-baseline justify-between gap-2 border-b border-white/15 pb-2">
        <strong className="min-w-0 break-words text-base">{title}</strong>
        <span className="font-mono text-xs tabular-nums">{format.format(total)} total</span>
      </header>
      {left.length === 0 ? <p className="text-sm">No flow data.</p> : <>
        <div className="mb-1 flex justify-between gap-2 break-words font-mono text-[10px] uppercase tracking-wider text-[#bec4b9]">
          <span>{sourceLabel}</span><span className="text-right">{targetLabel}</span>
        </div>
        <div className="grid grid-cols-[minmax(0,.78fr)_minmax(0,1.55fr)_minmax(0,.78fr)]">
          <div className="grid auto-rows-fr">
            {left.map(({ name, total: count }, i) => <button type="button" key={name}
              aria-pressed={!!routes && selected === name} onClick={() => setSelected(routes && selected === name ? null : name)}
              className="flex min-w-0 flex-col justify-center rounded-sm px-1 text-left leading-tight hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white">
              <span className="max-w-full truncate text-xs font-medium" title={name}>{name}</span>
              <span className="mt-0.5 flex items-center gap-1 font-mono text-xs tabular-nums">
                <span aria-hidden="true" className="size-1.5 rounded-full" style={{ backgroundColor: palette[i % palette.length] }} />
                {format.format(count)}
              </span>
            </button>)}
          </div>
          <svg viewBox={`0 0 216 ${height}`} preserveAspectRatio="none" aria-hidden="true" className="block w-full overflow-visible" style={{ height }}>
            {bands.map(band => <g key={JSON.stringify([band.from, band.to])}>
              <path d={band.path} fill={palette[band.color % palette.length]} className="motion-safe:transition-opacity"
                opacity={!routes ? .82 : selected === band.from ? 1 : .12} />
              {routes && selected === band.from && <path d={band.center} fill="none" stroke="#fff" strokeWidth="1.5"
                pathLength="100" strokeDasharray="6 94" className="orbit-flow-trace" />}
            </g>)}
            {left.map((node, i) => <rect key={node.name} x="-2" y={node.top} width="3" height={node.size} fill={palette[i % palette.length]} />)}
            {right.map(node => <rect key={node.name} x="215" y={node.top} width="2" height={node.size} fill="#dce1d4" />)}
          </svg>
          <div className="grid auto-rows-fr" aria-live="polite" aria-atomic="true">
            {right.map(node => <div key={node.name} className="flex min-w-0 flex-col justify-center px-1 text-right leading-tight">
              <span className="truncate text-xs font-medium" title={node.name}>{node.name}</span>
              <span className="mt-0.5 font-mono text-xs tabular-nums">{format.format(routes ? routes.get(node.name) ?? 0 : node.total)}</span>
            </div>)}
          </div>
        </div>
        <style>{`
          .orbit-flow-trace { opacity: 0; }
          @media (prefers-reduced-motion: no-preference) {
            @keyframes orbit-flow-route { 0% { stroke-dashoffset: 6; opacity: 0; } 20%,75% { opacity: .9; } 100% { stroke-dashoffset: -100; opacity: 0; } }
            .orbit-flow-trace { animation: orbit-flow-route .85s ease-in-out; }
          }
        `}</style>
      </>}
    </div>
  );
}
