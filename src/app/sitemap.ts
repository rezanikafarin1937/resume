
import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const BASE_URL = "https://rezanikafarin1937.github.io/resume";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${BASE_URL}/`,
      lastModified: "2026-12-14",
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${BASE_URL}/fa/`,
      lastModified: "2026-12-14",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/en/`,
      lastModified: "2026-12-14",
      changeFrequency: "monthly",
      priority: 0.9,
    },
  ];
}
