import type { MetadataRoute } from "next";
import { CATEGORIES } from "@/lib/categories";
import { loadSpecs } from "@/lib/load-specs";
import { siteConfig } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const specs = loadSpecs();

  return [
    { url: siteConfig.url, changeFrequency: "weekly", priority: 1 },
    { url: `${siteConfig.url}/components`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteConfig.url}/collections` },
    { url: `${siteConfig.url}/changelog` },
    ...CATEGORIES.map((c) => ({
      url: `${siteConfig.url}/docs/${c.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...specs.map((spec) => ({
      url: `${siteConfig.url}/docs/${spec.category}/${spec.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
