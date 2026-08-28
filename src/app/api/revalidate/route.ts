import { timingSafeEqual } from "node:crypto";

import { revalidatePath, revalidateTag } from "next/cache";

import { PUBLIC_DATA_TAG } from "@/api/public/content";

function secretMatches(provided: string | null, expected: string): boolean {
  if (!provided) return false;
  const a = Buffer.from(provided);
  const b = Buffer.from(expected);
  // timingSafeEqual throws on a length mismatch, so compare lengths first.
  return a.length === b.length && timingSafeEqual(a, b);
}

function onlyStrings(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((entry): entry is string => typeof entry === "string") : [];
}

/**
 * Revalidation webhook.
 *
 * The Express admin controllers POST here after every successful write, so the
 * ISR-cached marketing page picks up the change immediately instead of waiting
 * out its 1-hour window.
 *
 *   POST /api/revalidate
 *   x-revalidate-secret: <REVALIDATION_SECRET>
 *   { "tags": ["public-data"], "paths": ["/"] }
 *
 * Both fields are optional; `tags` defaults to `["public-data"]`. `paths` is
 * there for manual recovery — e.g. forcing a refresh after a deploy whose
 * build-time content fetch failed and fell back to bundled copy.
 */
export async function POST(request: Request) {
  const expected = process.env.REVALIDATION_SECRET;

  if (!expected) {
    return Response.json(
      { revalidated: false, message: "REVALIDATION_SECRET is not configured on the frontend." },
      { status: 500 },
    );
  }

  if (!secretMatches(request.headers.get("x-revalidate-secret"), expected)) {
    return Response.json({ revalidated: false, message: "Invalid secret." }, { status: 401 });
  }

  const body = (await request.json().catch(() => ({}))) as {
    tags?: unknown;
    paths?: unknown;
  };

  const requestedTags = onlyStrings(body.tags);
  const tags = requestedTags.length > 0 ? requestedTags : [PUBLIC_DATA_TAG];
  const paths = onlyStrings(body.paths);

  // Next 16 requires a revalidation profile. `{ expire: 0 }` is the documented
  // choice for external systems calling a Route Handler that need the data gone
  // immediately — an admin who just hit Save expects the live site to reflect it,
  // not to serve stale HTML while it refreshes in the background.
  for (const tag of tags) revalidateTag(tag, { expire: 0 });
  for (const path of paths) revalidatePath(path);

  return Response.json({ revalidated: true, tags, paths });
}
