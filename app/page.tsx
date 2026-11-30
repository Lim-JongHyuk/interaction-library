import Link from "next/link";
import { loadSpecs, toCatalogEntry } from "@/lib/load-specs";
import { CATEGORIES } from "@/lib/categories";
import { featuredComponents } from "@/lib/library";
import { CATEGORY_ICONS } from "@/components/site/category-icons";
import { ComponentCard } from "@/components/site/component-card";

export default function Home() {
  const specs = loadSpecs();
  const featured = featuredComponents(specs);

  return (
    <div className="mx-auto w-full max-w-[1440px] px-4 pb-12 sm:px-8 sm:pb-16 lg:px-12">
      <section className="orbit-hero relative isolate grid items-center overflow-hidden border-b border-border py-10 md:min-h-[420px] md:grid-cols-[1.2fr_1fr] md:py-14 lg:min-h-[490px] lg:py-20">
        <div className="relative z-10 max-w-2xl">
          <p className="mb-4 font-mono text-xs font-medium uppercase tracking-[0.16em] text-accent">React motion library</p>
          <h1 className="text-balance text-[clamp(2.75rem,7.1vw,5.5rem)] font-semibold leading-[0.94] tracking-[-0.075em]">
            Put your interface in motion.
          </h1>
          <p className="mt-6 max-w-lg text-pretty text-base leading-7 text-muted-foreground sm:text-lg">
            Explore {specs.length} React components. Play with the motion, tune the details, and add the result to your project.
          </p>
          <div className="mt-7 flex flex-wrap gap-2.5">
            <Link href="/components" className="inline-flex min-h-11 items-center gap-3 rounded-md bg-accent px-4 text-sm font-semibold text-accent-foreground hover:opacity-85">
              Browse components <span aria-hidden="true">→</span>
            </Link>
            <Link href="/collections" className="inline-flex min-h-11 items-center rounded-md border border-border bg-background/60 px-4 text-sm font-medium hover:border-accent hover:text-accent">
              Explore collections
            </Link>
          </div>
        </div>
        <div className="orbit-art" aria-hidden="true">
          <div className="orbit-art-center" />
          <div className="orbit-track orbit-track-first"><span /></div>
          <div className="orbit-track orbit-track-second"><span /></div>
          <div className="orbit-track orbit-track-third"><span /></div>
        </div>
      </section>

      <section aria-labelledby="featured-title" className="mt-10 sm:mt-14">
        <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3">
          <h2 id="featured-title" className="text-2xl font-semibold tracking-[-0.04em] sm:text-3xl">Featured components</h2>
          <Link href="/components?view=featured" className="text-sm text-muted-foreground hover:text-accent">Browse featured <span aria-hidden="true">→</span></Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((spec) => <ComponentCard key={`${spec.category}/${spec.slug}`} spec={toCatalogEntry(spec)} />)}
        </div>
      </section>

      <section aria-labelledby="categories-title" className="mt-12 sm:mt-16">
        <h2 id="categories-title" className="mb-5 text-2xl font-semibold tracking-[-0.04em] sm:text-3xl">Browse by category</h2>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
          {CATEGORIES.map((category) => {
            const count = specs.filter((spec) => spec.category === category.slug).length;
            const Icon = CATEGORY_ICONS[category.slug];
            return (
              <Link key={category.slug} href={`/docs/${category.slug}`} className="group flex min-w-0 items-center gap-2 rounded-lg border border-border bg-card px-2.5 py-3.5 text-sm font-medium transition-colors hover:border-accent/50 hover:bg-muted sm:gap-3 sm:px-4">
                {Icon && <Icon className="hidden size-4 shrink-0 text-accent min-[370px]:block" />}
                <span className="min-w-0 break-words">{category.label}</span>
                <span className="ml-auto font-mono text-xs tabular-nums text-muted-foreground">{count}</span>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
