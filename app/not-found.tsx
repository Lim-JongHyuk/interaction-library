import Link from "next/link";

export const metadata = { title: "404" };

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6 px-6 py-24 text-center">
      <p className="text-7xl font-semibold tracking-tight sm:text-8xl">
        404
      </p>
      <div className="flex flex-col gap-1">
        <h1 className="text-lg font-medium">Page not found</h1>
        <p className="text-sm text-muted-foreground">
          Check the address or browse the component library.
        </p>
      </div>
      <div className="flex gap-3">
        <Link
          href="/"
          className="rounded-lg border border-border px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-muted"
        >
          Home
        </Link>
        <Link
          href="/components"
          className="rounded-lg border border-border bg-muted px-5 py-2.5 text-sm font-semibold transition-colors hover:border-accent/40"
        >
          Browse components
        </Link>
      </div>
    </div>
  );
}
