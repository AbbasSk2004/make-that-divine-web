import type { MetadataRoute } from "next";

import { SITE_URL } from "@/lib/site";

/**
 * The marketing site is a single page: Services, Portfolio, About, and Contact
 * are anchor sections on `/`, not routes. Only `/` is listed here — submitting
 * `/services` and friends would hand Google a set of 404s, and listing the
 * `/#services` fragments would just be duplicates it canonicalises back to `/`.
 *
 * Add an entry here (or map over fetched items) if real routes are ever split out.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
