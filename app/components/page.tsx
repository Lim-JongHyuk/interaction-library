import { loadSpecs, toCatalogEntry } from "@/lib/load-specs";
import { CatalogView } from "@/components/site/catalog-view";
import { connection } from "next/server";

export const metadata = { title: "Components" };

export default async function ComponentsPage() {
  await connection();
  return <CatalogView specs={loadSpecs().map(toCatalogEntry)} />;
}
