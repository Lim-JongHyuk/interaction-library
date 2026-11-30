"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CATEGORIES } from "@/lib/categories";
import type { LibraryEntry } from "@/lib/library";
import { CATEGORY_ICONS } from "@/components/site/category-icons";
import { cn } from "@/lib/cn";

const pages = [
  { href: "/", label: "Introduction" },
  { href: "/components", label: "Components" },
  { href: "/collections", label: "Collections" },
  { href: "/changelog", label: "Changelog" },
];

export function SidebarNav({ specs, onNavigate }: { specs: LibraryEntry[]; onNavigate?: () => void }) {
  const pathname = usePathname();
  const [, categorySlug, selectedSlug] = pathname.match(/^\/docs\/([^/]+)\/([^/]+)$/) ?? [];
  const category = CATEGORIES.find((item) => item.slug === categorySlug);
  const inCategory = category ? specs.filter((spec) => spec.category === category.slug) : [];

  function navLink(href: string, label: string, active = false) {
    return (
      <Link key={href} href={href} aria-current={active ? "page" : undefined} onClick={onNavigate} className={cn(
        "block rounded-md px-2.5 py-2 hover:bg-muted hover:text-foreground",
        active ? "bg-muted font-medium text-foreground" : "text-muted-foreground"
      )}>
        {label}
      </Link>
    );
  }

  return (
    <nav aria-label="Library" className="space-y-7 px-4 py-5 text-sm">
      <div>
        {pages.map(({ href, label }) => navLink(href, label, pathname === href))}
        {navLink("/components?view=featured", "Featured")}
      </div>
      {category && selectedSlug ? (
        <div>
          <h2 className="mb-2 border-b border-border px-2.5 pb-2 text-xs font-semibold">
            <Link href={`/docs/${category.slug}`} onClick={onNavigate} className="flex items-center gap-2 hover:text-accent">
              <span aria-hidden="true">←</span>{category.label}
            </Link>
          </h2>
          {inCategory.map((spec) => navLink(`/docs/${spec.category}/${spec.slug}`, spec.name, spec.slug === selectedSlug))}
        </div>
      ) : (
        <div>
          <h2 className="mb-2 px-2.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">Categories</h2>
          {CATEGORIES.map((item) => {
            const href = `/docs/${item.slug}`;
            const selected = pathname === href;
            const Icon = CATEGORY_ICONS[item.slug];
            const count = specs.filter((spec) => spec.category === item.slug).length;
            return (
              <Link
                key={item.slug}
                href={href}
                onClick={onNavigate}
                aria-current={selected ? "page" : undefined}
                className={cn("flex items-center gap-2 rounded-md px-2.5 py-2 hover:bg-muted hover:text-foreground", selected ? "bg-muted font-medium text-foreground" : "text-muted-foreground")}
              >
                {Icon && <Icon className="size-3.5" />}
                <span>{item.label}</span>
                <span className="ml-auto font-mono text-xs tabular-nums">{count}</span>
              </Link>
            );
          })}
        </div>
      )}
    </nav>
  );
}
