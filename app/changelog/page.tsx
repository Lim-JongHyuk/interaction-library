import Link from "next/link";
import { loadSpecs } from "@/lib/load-specs";

export const metadata = { title: "Changelog" };

const monthFormat = new Intl.DateTimeFormat("en", { month: "long", year: "numeric", timeZone: "UTC" });

export default function ChangelogPage() {
  const specs = loadSpecs();
  const months = new Map<string, typeof specs>();
  for (const spec of specs) {
    const month = spec.createdAt.slice(0, 7);
    const entries = months.get(month);
    if (entries) entries.push(spec);
    else months.set(month, [spec]);
  }
  const releases = [...months].sort(([a], [b]) => b.localeCompare(a));

  return (
    <div className="mx-auto w-full max-w-[960px] px-4 py-8 sm:px-8 sm:py-12">
      <header className="border-b border-border pb-7">
        <h1 className="text-4xl font-semibold tracking-[-0.06em] sm:text-5xl">Changelog</h1>
        <p className="mt-3 text-sm text-muted-foreground">Component releases by month.</p>
      </header>
      {releases.map(([month, items]) => (
        <section key={month} id={month} className="scroll-mt-20 border-b border-border py-6">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-lg font-semibold tracking-tight">
              <a href={`#${month}`} className="hover:text-accent">
                <time dateTime={month}>{monthFormat.format(new Date(`${month}-01T00:00:00Z`))}</time>
              </a>
            </h2>
            <span className="font-mono text-xs text-muted-foreground">{items.length} {items.length === 1 ? "component" : "components"}</span>
          </div>
          <ul className="grid gap-x-6 gap-y-1.5 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <li key={`${item.category}/${item.slug}`}>
                <Link href={`/docs/${item.category}/${item.slug}`} prefetch={false} className="block rounded-md px-2 py-1.5 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
