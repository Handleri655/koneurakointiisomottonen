import type { MetadataRoute } from "next";
import { company } from "@/lib/company";
import { paths, type PageId } from "@/lib/routes";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = Object.keys(paths) as PageId[];
  const lastModified = new Date();

  return pages.flatMap((page) => [
    {
      url: `${company.website}${paths[page].fi}`,
      lastModified,
      changeFrequency: page === "home" ? "weekly" : "monthly",
      priority: page === "home" ? 1 : 0.7,
    },
    {
      url: `${company.website}${paths[page].en}`,
      lastModified,
      changeFrequency: page === "home" ? "weekly" : "monthly",
      priority: page === "home" ? 0.8 : 0.6,
    },
  ]);
}
