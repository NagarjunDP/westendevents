import { MetadataRoute } from "next";
import { allSEOPages } from "@/data/seo-pages";
import { indexableSlugs } from "@/data/seo/triage-decisions";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.westendevent.com";

  // Deterministic baseline timestamp for content freshness signaling
  const staticLastMod = new Date("2026-03-01T00:00:00.000Z");
  const hubLastMod = new Date("2026-03-15T00:00:00.000Z");
  const pageLastMod = new Date("2026-03-10T00:00:00.000Z");

  const staticRoutes = [
    { path: "", priority: 1.0, changeFrequency: "daily" as const },
    { path: "/about", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/services", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/collection", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/gallery", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/testimonials", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/destinations", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/destination-weddings-for-nris", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/blog", priority: 0.7, changeFrequency: "weekly" as const }
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((r) => ({
    url: `${baseUrl}${r.path}`,
    lastModified: staticLastMod,
    changeFrequency: r.changeFrequency,
    priority: r.priority
  }));

  // Only indexable pages are submitted to search crawlers (triage consolidation)
  const programmaticEntries: MetadataRoute.Sitemap = allSEOPages
    .filter((page) => indexableSlugs.has(page.slug))
    .map((page) => {
      let priority = 0.85;
      let lastModified = pageLastMod;

      if (page.pageType === "hub") {
        priority = 0.95;
        lastModified = hubLastMod;
      } else if (page.pageType === "pillar") {
        priority = 0.9;
      }

      return {
        url: `${baseUrl}/${page.slug}`,
        lastModified,
        changeFrequency: "weekly" as const,
        priority
      };
    });

  return [...staticEntries, ...programmaticEntries];
}
