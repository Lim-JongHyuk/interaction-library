import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSpec, loadSpecs } from "@/lib/load-specs";
import { getComponentName } from "@/lib/codegen";
import { DetailView } from "@/components/studio/detail-view";
import { buildRegistryItem } from "@/lib/build-registry";

export function generateStaticParams() {
  return loadSpecs().map((spec) => ({ category: spec.category, slug: spec.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}): Promise<Metadata> {
  const { category, slug } = await params;
  const spec = getSpec(category, slug);
  if (!spec) return {};

  return {
    title: spec.name,
    description: spec.description,
    openGraph: { title: spec.name, description: spec.description },
  };
}

export default async function ComponentDetailPage({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category, slug } = await params;
  const spec = getSpec(category, slug);
  if (!spec) notFound();

  const { files, devDependencies } = buildRegistryItem(spec);
  return (
    <DetailView
      key={`${category}/${slug}`}
      spec={spec}
      componentName={getComponentName(files[0].content, spec.name)}
      targets={files.map((file) => file.target)}
      devDependencies={devDependencies}
    />
  );
}
