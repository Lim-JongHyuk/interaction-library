"use client";

// deps: motion
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

interface RankSeries {
  id: string;
  label: string;
  before: number;
  after: number;
}

const sample: RankSeries[] = [
  { id: "rail", label: "Rail", before: 84, after: 61 },
  { id: "bike", label: "Bicycle", before: 47, after: 92 },
  { id: "foot", label: "Walking", before: 65, after: 78 },
  { id: "bus", label: "Bus", before: 56, after: 43 },
];

interface RankShiftProps {
  title?: string;
  beforeLabel?: string;
  afterLabel?: string;
  accent?: string;
  series?: RankSeries[];
}

export function RankShift({
  title = "Journeys by mode", beforeLabel = "Before", afterLabel = "After",
  accent = "#b0e875", series = sample,
}: RankShiftProps = {}) {
  const [period, setPeriod] = useState<"before" | "after">("before");
  const reduced = useReducedMotion();
  const rows = series.filter(row =>
    Number.isFinite(row.before) && row.before >= 0 && Number.isFinite(row.after) && row.after >= 0
  );
  const max = rows.reduce((peak, row) => Math.max(peak, row.before, row.after), 1);
  rows.sort((a, b) => b[period] - a[period]);

  return (
    <section aria-label={title} className="flex max-h-full w-full max-w-md flex-col rounded-2xl border border-zinc-700 bg-[#19221f] p-4 text-[#f1f3e9] sm:p-6">
      <div className="mb-4 flex shrink-0 flex-wrap items-center justify-between gap-3">
        <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
        <div className="flex rounded-lg border border-white/25 p-0.5">
          {(["before", "after"] as const).map(key => (
            <button key={key} type="button" aria-pressed={period === key} onClick={() => setPeriod(key)}
              className="min-h-8 rounded-md px-2.5 text-xs focus-visible:outline-2 focus-visible:outline-offset-2"
              style={period === key ? { color: "#101610", backgroundColor: "#e3ebd9" } : undefined}>
              {key === "before" ? beforeLabel : afterLabel}
            </button>
          ))}
        </div>
      </div>
      {rows.length ? (
        <ol aria-label={period === "before" ? beforeLabel : afterLabel} className="min-h-0 space-y-1 overflow-y-auto">
          {rows.map((row, index) => (
            <motion.li key={row.id} layout={reduced ? false : "position"}
              transition={{ type: "spring", stiffness: 370, damping: 36 }}
              className="grid grid-cols-[2ch_minmax(0,1fr)_auto] items-center gap-x-3 border-t border-white/15 py-2 font-mono text-sm">
              <span aria-hidden="true" className="text-xs text-zinc-300">{String(index + 1).padStart(2, "0")}</span>
              <span className="min-w-0 break-words">{row.label}</span>
              <span className="tabular-nums">{row[period]}</span>
              <div aria-hidden="true" className="col-start-2 col-end-4 mt-1.5 h-1.5 rounded-full bg-white/10">
                <motion.div initial={false} animate={{ scaleX: row[period] / max }}
                  transition={{ duration: reduced ? 0 : 0.4 }} style={{ backgroundColor: accent }}
                  className="h-full origin-left rounded-full" />
              </div>
            </motion.li>
          ))}
        </ol>
      ) : <p className="text-sm text-zinc-300">No data to compare.</p>}
    </section>
  );
}
