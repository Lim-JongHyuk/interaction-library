"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import type { MotionSpec, ParamDef } from "@/lib/spec";
import { defaultParamValues, generateUsageCode, type ParamValues } from "@/lib/codegen";
import { needsPreviewHeight } from "@/lib/library";
import { CATEGORIES } from "@/lib/categories";
import { ParamControls } from "@/components/studio/param-controls";
import { CopyButton } from "@/components/studio/copy-button";
import { RegistryPreview } from "@/components/site/registry-preview";
import { cn } from "@/lib/cn";
import { useMounted } from "@/lib/use-mounted";

export function DetailView({
  spec,
  targets,
  componentName,
  devDependencies = [],
}: {
  spec: MotionSpec;
  targets: string[];
  componentName: string;
  devDependencies?: string[];
}) {
  const [values, setValues] = useState<ParamValues>(() => defaultParamValues(spec));
  const [replayKey, setReplayKey] = useState(0);
  const [grid, setGrid] = useState(false);
  const [playing, setPlaying] = useState(true);
  const mounted = useMounted();
  const id = `${spec.category}/${spec.slug}`;
  const category = CATEGORIES.find((item) => item.slug === spec.category)?.label ?? spec.category;
  const command = `pnpm dlx shadcn@latest add ${mounted ? window.location.origin : "<site-url>"}/${spec.install.registryPath}`;
  const usage = generateUsageCode(spec, values, componentName, { includeDefaults: true });
  const isScrollable = spec.trigger === "scroll" && spec.category === "sections";

  return (
    <article className="mx-auto w-full max-w-[1140px] px-4 py-8 sm:px-8 sm:py-12">
      <header className="pb-7">
        <nav aria-label="Breadcrumb" className="flex flex-wrap gap-x-2 font-mono text-xs text-muted-foreground">
          <Link href="/components" className="hover:text-accent">Components</Link>
          <span aria-hidden="true">/</span>
          <Link href={`/docs/${spec.category}`} className="hover:text-accent">{category}</Link>
        </nav>
        <h1 className="mt-4 text-balance text-4xl font-semibold tracking-[-0.06em] sm:text-5xl">{spec.name}</h1>
        <p className="mt-3 max-w-2xl text-pretty text-base leading-7 text-muted-foreground">{spec.description}</p>
        <div className="mt-5 flex flex-wrap items-center gap-2 text-xs">
          <a className="rounded-md bg-accent px-3 py-2 font-semibold text-accent-foreground hover:opacity-85" href="#installation">Install component</a>
          <a className="rounded-md border border-border px-3 py-2 font-medium hover:border-accent hover:text-accent" href="#usage">View usage</a>
          {spec.status === "beta" && <span className="rounded-md border border-border px-2 py-1 font-mono text-muted-foreground">Beta</span>}
        </div>
      </header>

      <section id="preview" aria-labelledby="preview-title" className="scroll-mt-20 overflow-clip rounded-2xl border border-border">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-border bg-card px-4 py-2">
          <h2 id="preview-title" className="text-sm font-semibold">Live preview</h2>
          <div className="flex flex-wrap items-center gap-1.5">
            <button type="button" aria-pressed={grid} onClick={() => setGrid(!grid)} className="orbit-control">Grid</button>
            <button type="button" onClick={() => setPlaying(!playing)} className="orbit-control">{playing ? "Stop" : "Play"}</button>
            <button type="button" onClick={() => { setReplayKey(replayKey + 1); setPlaying(true); }} className="orbit-control">Replay</button>
          </div>
        </div>
        <div className={cn(
          "dark relative isolate bg-[#111116] text-zinc-100",
          grid && "orbit-preview-grid",
          isScrollable ? "min-h-80" : "flex min-h-80 items-center justify-center overflow-hidden p-4 sm:min-h-[420px] sm:p-6"
        )}>
          {mounted && playing ? (
            <div className={cn("min-w-0 w-full", isScrollable ? "relative" : "orbit-preview-content flex items-center justify-center", needsPreviewHeight(spec) && "h-[320px] sm:h-[380px]")}>
              <RegistryPreview
                key={replayKey}
                id={id}
                values={{ ...spec.demo, ...values }}
                loading={<PreviewStatus>Loading preview…</PreviewStatus>}
                unavailable={<PreviewStatus>Preview unavailable</PreviewStatus>}
              />
            </div>
          ) : <PreviewStatus>{playing ? "Loading preview…" : "Preview stopped"}</PreviewStatus>}
        </div>
        {(spec.triggerNote || isScrollable) && (
          <p className="border-t border-border px-4 py-2.5 text-sm text-muted-foreground">
            {spec.triggerNote ?? "Scroll through the page to see the effect."}
          </p>
        )}
      </section>

      <div className="mt-9 grid items-start gap-8 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <section id="controls" aria-labelledby="controls-title" className="min-w-0 scroll-mt-20">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h2 id="controls-title" className="text-2xl font-semibold tracking-tight">Customize</h2>
            {spec.params.length > 0 && <button type="button" onClick={() => setValues(defaultParamValues(spec))} className="orbit-control">Reset values</button>}
          </div>
          {spec.params.length > 0 ? (
            <ParamControls params={spec.params} values={values} onChange={(key, value) => setValues((current) => ({ ...current, [key]: value }))} grid />
          ) : <p className="text-sm text-muted-foreground">This component has no adjustable properties.</p>}
        </section>
        <section id="usage" aria-labelledby="usage-title" className="min-w-0 scroll-mt-20 xl:sticky xl:top-20">
          <h2 id="usage-title" className="mb-4 text-2xl font-semibold tracking-tight">Usage</h2>
          <CodePanel label="React · TSX" value={usage} />
          <p className="mt-3 text-sm text-muted-foreground">The snippet updates as you adjust the preview settings.</p>
        </section>
      </div>

      <section id="installation" aria-labelledby="installation-title" className="mt-12 scroll-mt-20 border-t border-border pt-8">
        <h2 id="installation-title" className="text-2xl font-semibold tracking-tight">Installation</h2>
        <h3 id="cli" className="mt-5 scroll-mt-20 font-semibold">CLI</h3>
        <p className="mb-3 mt-1 text-sm text-muted-foreground">Run this command from the root of your shadcn project.</p>
        <CodePanel label="Terminal" value={command} />
        <h3 id="manual" className="mt-6 scroll-mt-20 font-semibold">Manual</h3>
        <p className="mt-1 text-sm text-muted-foreground">Copy each source file into the path shown below.</p>
        {spec.dependencies.length > 0 && (
          <div className="mt-3">
            <CodePanel label="Dependencies" value={[
              `pnpm add ${spec.dependencies.join(" ")}`,
              ...(devDependencies.length ? [`pnpm add -D ${devDependencies.join(" ")}`] : []),
            ].join("\n")} />
          </div>
        )}
        <ManualSource id={id} targets={targets} registryPath={spec.install.registryPath} />
      </section>

      <section id="reference" aria-labelledby="reference-title" className="mt-12 scroll-mt-20 border-t border-border pt-8">
        <h2 id="reference-title" className="text-2xl font-semibold tracking-tight">Props and accessibility</h2>
        {spec.params.length > 0 && (
          <div tabIndex={0} role="region" aria-label="Component props" className="mt-4 overflow-x-auto rounded-xl border border-border">
            <table className="w-full min-w-[520px] border-collapse text-left text-sm">
              <thead className="bg-muted text-xs text-muted-foreground">
                <tr>{["Prop", "Control", "Default", "Values"].map((label) => <th key={label} scope="col" className="px-4 py-3 font-medium">{label}</th>)}</tr>
              </thead>
              <tbody>
                {spec.params.map((param) => (
                  <tr key={param.key} className="border-t border-border text-muted-foreground">
                    <th scope="row" className="px-4 py-3 font-mono text-xs font-medium text-foreground">{param.key}</th>
                    <td className="px-4 py-3">{param.control}</td>
                    <td className="px-4 py-3 font-mono text-xs">{String(param.default)}</td>
                    <td className="px-4 py-3 text-xs">{describe(param)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <div className="mt-5 max-w-2xl text-sm leading-6 text-muted-foreground">
          <h3 className="font-semibold text-foreground">Reduced motion</h3>
          <p>{spec.a11y.reducedMotion}</p>
          {spec.a11y.notes?.map((note) => <p key={note} className="mt-1">{note}</p>)}
          {spec.credits && (
            <p className="mt-3">
              {spec.credits.author && <span>{spec.credits.author} </span>}
              {spec.credits.inspiredBy && <>Inspired by {spec.credits.inspirationUrl
                ? <a className="underline underline-offset-2" href={spec.credits.inspirationUrl}>{spec.credits.inspiredBy}</a>
                : spec.credits.inspiredBy}</>}
              {spec.credits.license && <span> {spec.credits.license}</span>}
            </p>
          )}
        </div>
      </section>
    </article>
  );
}

interface SourceBundle {
  files: { target: string; content: string }[];
  highlighted: string;
}

function ManualSource({ id, targets, registryPath }: { id: string; targets: string[]; registryPath: string }) {
  const [bundle, setBundle] = useState<SourceBundle | null>(null);
  const [failed, setFailed] = useState(false);
  const requested = useRef(false);

  async function load() {
    if (requested.current) return;
    requested.current = true;
    setFailed(false);
    try {
      const response = await fetch(`/docs/${id}/source`);
      if (!response.ok) throw new Error("Source unavailable");
      setBundle(await response.json());
    } catch {
      requested.current = false;
      setFailed(true);
    }
  }

  return (
    <div id="source" className="mt-4 space-y-3 scroll-mt-20">
      {targets.map((target, index) => (
        <details key={target} onToggle={(event) => { if (event.currentTarget.open) void load(); }}
          className="overflow-hidden rounded-xl border border-border bg-card">
          <summary className="cursor-pointer break-all px-4 py-3 font-mono text-xs hover:text-accent">{target}</summary>
          {bundle ? (
            <CodePanel label={target.split("/").at(-1) ?? target} value={bundle.files[index].content}
              html={index === 0 ? bundle.highlighted : undefined} />
          ) : failed ? (
            <div className="flex items-center gap-3 p-4 text-sm">
              <span role="status">Source could not be loaded.</span>
              <button type="button" className="orbit-control" onClick={load}>Retry</button>
              <a href={`/${registryPath}`} className="underline">Open registry JSON</a>
            </div>
          ) : <p role="status" className="p-4 text-sm text-muted-foreground">Loading source…</p>}
        </details>
      ))}
      <noscript><a href={`/${registryPath}`} className="underline">Open source in registry JSON</a></noscript>
    </div>
  );
}

function PreviewStatus({ children }: { children: React.ReactNode }) {
  return <p role="status" className="grid min-h-80 place-items-center text-sm text-zinc-300">{children}</p>;
}

function CodePanel({ label, value, html }: { label: string; value: string; html?: string }) {
  return (
    <div className="overflow-hidden rounded-lg border border-border bg-card">
      <div className="flex items-center justify-between gap-3 border-b border-border bg-muted/50 px-3 py-2 font-mono text-xs text-muted-foreground">
        <span>{label}</span><CopyButton text={value} label={label} />
      </div>
      {html ? (
        <div tabIndex={0} role="region" aria-label={label} className="orbit-highlight max-h-96 overflow-auto text-xs leading-6" dangerouslySetInnerHTML={{ __html: html }} />
      ) : (
        <pre tabIndex={0} aria-label={label} className="max-h-96 overflow-auto p-4 font-mono text-xs leading-6 text-foreground"><code>{value}</code></pre>
      )}
    </div>
  );
}

function describe(param: ParamDef) {
  if (param.control === "slider") return `${param.min}–${param.max}${param.unit ?? ""}`;
  if (param.control === "select") return param.options.join(", ");
  return "—";
}
