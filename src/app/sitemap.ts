import type { MetadataRoute } from "next";
import { services } from "@/content/services";
import { site } from "@/content/site";

// Bump when content changes meaningfully.
const UPDATED = "2026-12-03";

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number): MetadataRoute.Sitemap[number] => ({
    url: `${site.url}${path}`,
    lastModified: UPDATED,
    changeFrequency: "monthly",
    priority,
  });
  return [
    page("", 1),
    page("/services", 0.9),
    ...services.map((s) => page(`/services/${s.slug}`, 0.8)),
    page("/approach", 0.7),
    page("/industries", 0.7),
    page("/about", 0.6),
    page("/contact", 0.6),
  ];
}
