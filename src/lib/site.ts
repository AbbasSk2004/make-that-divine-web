/**
 * Canonical origin of the public site, e.g. `https://makethatdivine.com`.
 *
 * Deliberately has no fallback: a wrong base URL silently poisons every
 * canonical tag, sitemap entry, and Open Graph URL, which is far more damaging
 * than a failed build. Missing config fails loudly at import time instead.
 */
if (!process.env.NEXT_PUBLIC_SITE_URL) {
  throw new Error(
    "FATAL: NEXT_PUBLIC_SITE_URL environment variable is required for canonical SEO generation.",
  );
}

/** Trailing slash stripped so `${SITE_URL}/sitemap.xml` never doubles up. */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");

export const SITE_NAME = "Make That Divine";

export const SITE_DESCRIPTION =
  "Podcast production and brand strategy that makes your show easier to run and impossible to ignore.";

/**
 * Social share card. Points at the existing logo so previews work from day one —
 * swap this for a purpose-built 1200×630 image in `public/` when one exists.
 */
export const SITE_OG_IMAGE = "/logo-rounded.png";
