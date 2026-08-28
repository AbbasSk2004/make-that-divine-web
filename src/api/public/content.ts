import type { SiteContent } from "@/types/content";

import { API_BASE_URL } from "../api";

/** Cache tag every public fetch is tagged with, and what the webhook invalidates. */
export const PUBLIC_DATA_TAG = "public-data";

/** Default ISR window: serve cached HTML for an hour unless revalidated sooner. */
export const PUBLIC_REVALIDATE_SECONDS = 3600;

/**
 * Fetch the whole public payload for the marketing site.
 *
 * Cached by Next.js for `PUBLIC_REVALIDATE_SECONDS` and tagged with
 * `PUBLIC_DATA_TAG`, so an admin save can invalidate it instantly through
 * `/api/revalidate`. Because it is a tagged `fetch`, calling this from both the
 * layout and the page costs one request per render, not two.
 *
 * There is deliberately no bundled fallback: MongoDB is the only source of
 * truth. A failure throws, which means an initial build fails loudly rather
 * than shipping placeholder copy, and a failed ISR revalidation leaves the last
 * successfully rendered page in place.
 */
export async function getSiteContent(): Promise<SiteContent> {
  const response = await fetch(`${API_BASE_URL}/api/public/content`, {
    next: { revalidate: PUBLIC_REVALIDATE_SECONDS, tags: [PUBLIC_DATA_TAG] },
  });

  if (!response.ok) {
    throw new Error(
      `Content API ${API_BASE_URL} responded with ${response.status} ${response.statusText}`,
    );
  }

  return (await response.json()) as SiteContent;
}
