import { buildRegistryItem } from "@/lib/build-registry";
import { highlightTsx } from "@/lib/highlight";
import { getSpec, loadSpecs } from "@/lib/load-specs";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return loadSpecs().map(({ category, slug }) => ({ category, slug }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ category: string; slug: string }> }) {
  const { category, slug } = await params;
  const spec = getSpec(category, slug);
  if (!spec) return new Response(null, { status: 404 });

  const { files } = buildRegistryItem(spec);
  return Response.json({
    files: files.map(({ target, content }) => ({ target, content })),
    highlighted: await highlightTsx(files[0].content),
  });
}
