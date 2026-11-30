"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Fuse from "fuse.js";
import type { LibraryEntry } from "@/lib/library";
import { CATEGORIES } from "@/lib/categories";
import { cn } from "@/lib/cn";

const openSearchEvent = "orbit:open-search";

export function SearchTrigger() {
  return (
    <button
      type="button"
      aria-label="Search components"
      aria-haspopup="dialog"
      onClick={() => window.dispatchEvent(new Event(openSearchEvent))}
      className="inline-flex min-h-9 min-w-9 items-center justify-center gap-2 rounded-md border border-border bg-muted/60 px-2.5 text-sm text-muted-foreground hover:border-accent hover:text-foreground md:w-full md:justify-start"
    >
      <SearchIcon className="size-4" />
      <span className="hidden md:inline">Search components…</span>
      <kbd className="ml-auto hidden rounded border border-border px-1 py-0.5 text-[10px] xl:block">Ctrl/⌘ K</kbd>
    </button>
  );
}

export function SearchDialog({ library }: { library: LibraryEntry[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const router = useRouter();
  const fuse = useMemo(() => open ? new Fuse(library, {
    keys: ["name", "slug", "tags", "description", "category"],
    threshold: 0.35,
  }) : null, [library, open]);
  const results = (query.trim() ? fuse?.search(query.trim()).map((result) => result.item) ?? [] : library).slice(0, 8);

  useEffect(() => {
    function show() {
      const dialog = dialogRef.current;
      if (!dialog || dialog.open) return;
      dialog.showModal();
      setOpen(true);
      inputRef.current?.focus();
    }

    function handleShortcut(event: KeyboardEvent) {
      if ((!event.metaKey && !event.ctrlKey) || event.key.toLowerCase() !== "k" || event.repeat || event.defaultPrevented) return;
      event.preventDefault();
      if (dialogRef.current?.open) dialogRef.current.close();
      else show();
    }

    window.addEventListener(openSearchEvent, show);
    window.addEventListener("keydown", handleShortcut);
    return () => {
      window.removeEventListener(openSearchEvent, show);
      window.removeEventListener("keydown", handleShortcut);
    };
  }, []);

  function select(index: number) {
    const item = results[index];
    if (!item) return;
    dialogRef.current?.close();
    window.dispatchEvent(new Event("orbit:navigate"));
    router.push(`/docs/${item.category}/${item.slug}`);
  }

  return (
    <dialog
      ref={dialogRef}
      aria-label="Search components"
      onClose={() => {
        setOpen(false);
        setQuery("");
        setActiveIndex(0);
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      className="orbit-dialog fixed inset-x-0 top-[min(14vh,7rem)] mx-auto w-[calc(100%-2rem)] max-w-lg overflow-hidden rounded-xl border border-border bg-background text-foreground shadow-2xl"
    >
      <div>
        <div className="flex items-center gap-3 border-b border-border px-4 py-3">
          <SearchIcon className="size-4 shrink-0 text-muted-foreground" />
          <input
            ref={inputRef}
            type="search"
            role="combobox"
            aria-label="Search library"
            aria-autocomplete="list"
            aria-expanded={open}
            aria-controls="orbit-search-results"
            aria-activedescendant={open && results.length ? `orbit-search-item-${activeIndex}` : undefined}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={(event) => {
              if (event.nativeEvent.isComposing || !results.length) return;
              if (event.key === "Enter") {
                event.preventDefault();
                select(activeIndex);
              } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                event.preventDefault();
                const next = (activeIndex + (event.key === "ArrowDown" ? 1 : -1) + results.length) % results.length;
                setActiveIndex(next);
                document.getElementById(`orbit-search-item-${next}`)?.scrollIntoView({ block: "nearest" });
              }
            }}
            placeholder="Search components…"
            className="min-h-9 min-w-0 flex-1 rounded bg-transparent px-1.5 text-sm"
          />
          <button type="button" onClick={() => dialogRef.current?.close()} className="orbit-control">Close</button>
        </div>
        <ul id="orbit-search-results" aria-label="Search results" role="listbox" className="max-h-[55dvh] overflow-y-auto overscroll-contain p-2 empty:hidden">
          {open && results.map((item, index) => (
            <li
              id={`orbit-search-item-${index}`}
              key={`${item.category}/${item.slug}`}
              role="option"
              aria-selected={index === activeIndex}
              onPointerMove={() => setActiveIndex(index)}
              onClick={() => select(index)}
              className={cn("flex min-h-10 cursor-pointer items-center justify-between gap-3 rounded-md px-3 py-2 text-sm", index === activeIndex && "bg-muted text-accent")}
            >
              <span className="font-medium">{item.name}</span>
              <span className="text-right text-xs text-muted-foreground">{CATEGORIES.find((category) => category.slug === item.category)?.label}</span>
            </li>
          ))}
        </ul>
        {open && !results.length && <p role="status" className="p-6 text-center text-sm text-muted-foreground">No components found.</p>}
      </div>
    </dialog>
  );
}

function SearchIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true" {...props}>
      <circle cx="11" cy="11" r="6" /><path d="m16 16 4 4" />
    </svg>
  );
}
