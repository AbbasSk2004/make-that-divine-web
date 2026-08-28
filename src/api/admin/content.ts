import type { SiteContent } from "@/types/content";

import { api } from "../api";

/** Full content payload for the dashboard editor. */
export async function fetchAdminContent(): Promise<SiteContent> {
  const { data } = await api.get<SiteContent>("/admin/content");
  return data;
}

/**
 * Atomic publish from the dashboard's "Save changes" button.
 *
 * The backend reconciles every collection in one pass and then pings
 * `/api/revalidate`, so the public site updates immediately. The response is
 * the re-read content, which carries real database ids for anything that was
 * created locally — assign it back to state so subsequent saves update rather
 * than re-insert.
 */
export async function saveSiteContent(content: SiteContent): Promise<SiteContent> {
  const { data } = await api.put<SiteContent>("/admin/content", content);
  return data;
}
