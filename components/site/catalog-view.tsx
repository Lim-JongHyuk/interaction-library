"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import Fuse from "fuse.js";
import type { CatalogEntry } from "@/lib/library";
import { CATEGORIES } from "@/lib/categories";
import { ComponentCard } from "@/components/site/component-card";
import { cn } from "@/lib/cn";
import { featuredComponents } from "@/lib/library";

const TOP_TAG_COUNT = 10;
type FilterKey = "category" | "trigger" | "tag" | "q" | "view";

export function CatalogView({ specs }: { specs: CatalogEntry[] }) {
  const params = useSearchParams();
  const category = params.get("category") ?? "";
  const tag = params.get("tag") ?? "";
  const trigger = params.get("trigger") ?? "";
  const query = params.get("q") ?? "";
  const searchInput = useRef<HTMLInputElement>(null);
  const composing = useRef(false);
  useEffect(() => {
    const input = searchInput.current;
    if (input && !composing.current && input.value !== query && query === (new URLSearchParams(location.search).get("q") ?? "")) input.value = query;
  }, [query]);
  const featured = ["featured", "trending"].includes(params.get("view") ?? "");
  const categories = useMemo(() => {
    const selected = category.split(",");
    return CATEGORIES.filter((item) => selected.includes(item.slug));
  }, [category]);
  const pool = useMemo(() => featured ? featuredComponents(specs) : specs, [specs, featured]);
  const inCategory = useMemo(() => categories.length
    ? pool.filter((spec) => categories.some((item) => item.slug === spec.category))
    : pool, [pool, categories]);
  const triggers = useMemo(() => [...new Set(inCategory.map((spec) => spec.trigger))].sort(), [inCategory]);
  const [tagsExpanded, setTagsExpanded] = useState(false);

  const fuse = useMemo(() => new Fuse(inCategory, {
    keys: ["name", "slug", "tags", "description"],
    threshold: 0.35,
  }), [inCategory]);
  const matches = useMemo(() => {
    const result = query.trim() ? fuse.search(query.trim()).map((match) => match.item) : inCategory;
    return trigger ? result.filter((spec) => spec.trigger === trigger) : result;
  }, [inCategory, query, fuse, trigger]);
  const allTags = useMemo(() => {
    const counts = new Map<string, number>();
    matches.forEach((s) => s.tags.forEach((t) => counts.set(t, (counts.get(t) ?? 0) + 1)));
    // 빈도순 → 동률이면 알파벳순. 접힌 상태에서는 상위 태그만 노출한다.
    const tags = Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([t]) => t);
    if (tag && !counts.has(tag)) tags.unshift(tag);
    return tags;
  }, [matches, tag]);

  const visibleTags = useMemo(() => {
    if (tagsExpanded) return allTags;
    const top = allTags.slice(0, TOP_TAG_COUNT);
    if (tag && !top.includes(tag)) top.push(tag);
    return top;
  }, [allTags, tagsExpanded, tag]);

  function updateParams(next: Partial<Record<FilterKey, string>>, replace = false) {
    const url = new URL(window.location.href);
    for (const [key, value] of Object.entries(next)) {
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    if (url.href === window.location.href) return;
    if (replace) window.history.replaceState(null, "", url);
    else window.history.pushState(null, "", url);
  }

  const filtered = tag ? matches.filter((spec) => spec.tags.includes(tag)) : matches;

  return (
    <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-6 px-4 py-8 sm:px-8 sm:py-12">
      <header>
        <h1 className="text-4xl font-semibold tracking-[-0.06em] sm:text-5xl">{featured ? "Featured components" : "Components"}</h1>
        <p className="mt-3 text-sm text-muted-foreground">Preview React components, then open any component to tune and install it.</p>
      </header>
      <div className="flex flex-col gap-4 rounded-xl border border-border bg-muted/35 p-3 sm:p-4">
        <div className="grid grid-cols-2 items-center gap-2 sm:grid-cols-[minmax(0,1fr)_auto_auto]">
          <input
            type="search"
            aria-label="Filter components"
            ref={searchInput}
            defaultValue={query}
            onCompositionStart={() => { composing.current = true; }}
            onCompositionEnd={(e) => {
              composing.current = false;
              updateParams({ q: e.currentTarget.value }, true);
            }}
            onChange={(e) => {
              if (!composing.current) updateParams({ q: e.currentTarget.value }, true);
            }}
            placeholder="Search by name, tag, or keyword…"
            className="col-span-2 min-h-10 w-full min-w-0 rounded-md border border-border bg-background px-3 text-sm sm:col-span-1"
          />
          <select
            aria-label="Category"
            value={categories.length > 1 ? category : categories[0]?.slug ?? ""}
            onChange={(e) => updateParams({ category: e.target.value, trigger: "", tag: "" })}
            className="min-h-10 max-w-full rounded-md border border-border bg-background px-3 text-sm"
          >
            <option value="">All categories</option>
            {categories.length > 1 && <option value={category}>{categories.map((item) => item.label).join(" + ")}</option>}
            {CATEGORIES.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.label}
              </option>
            ))}
          </select>
          <select
            aria-label="Motion trigger"
            value={trigger}
            onChange={(e) => updateParams({ trigger: e.target.value, tag: "" })}
            className="min-h-10 min-w-0 rounded-md border border-border bg-background px-3 text-sm"
          >
            <option value="">All triggers</option>
            {trigger && !triggers.some((item) => item === trigger) && <option value={trigger}>{trigger}</option>}
            {triggers.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </div>

        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            aria-pressed={!tag}
            onClick={() => updateParams({ tag: "" })}
            className={cn(
              "rounded-full border border-border px-2.5 py-1 text-xs",
              !tag ? "border-accent/50 bg-muted text-accent" : "text-muted-foreground hover:bg-muted"
            )}
          >
            All tags
          </button>
          {visibleTags.map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={tag === t}
              onClick={() => updateParams({ tag: tag === t ? "" : t })}
              className={cn(
                "rounded-full border border-border px-2.5 py-1 text-xs",
                tag === t ? "border-accent/50 bg-muted text-accent" : "text-muted-foreground hover:bg-muted"
              )}
            >
              #{t}
            </button>
          ))}
          {(tagsExpanded ? allTags.length > TOP_TAG_COUNT : allTags.length > visibleTags.length) && (
            <button
              type="button"
              aria-expanded={tagsExpanded}
              onClick={() => setTagsExpanded((v) => !v)}
              className="rounded-full px-2.5 py-1 text-xs text-muted-foreground underline-offset-2 hover:text-foreground hover:underline"
            >
              {tagsExpanded ? "Show fewer" : `+${allTags.length - visibleTags.length} more`}
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <p role="status" className="font-mono text-xs text-muted-foreground">{filtered.length} {filtered.length === 1 ? "component" : "components"}</p>
        {(category || trigger || tag || query || featured) && (
          <button type="button" className="orbit-control" onClick={() => {
            updateParams({ category: "", tag: "", trigger: "", q: "", view: "" });
          }}>Clear filters</button>
        )}
      </div>
      {filtered.length === 0 ? (
        <p className="rounded-xl border border-border p-8 text-center text-sm text-muted-foreground">No matching components. Try another keyword or clear your filters.</p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-3">
          {filtered.map((spec) => (
            <ComponentCard key={`${spec.category}/${spec.slug}`} spec={spec} gallery />
          ))}
        </div>
      )}
    </div>
  );
}
