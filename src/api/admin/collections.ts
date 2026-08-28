import type {
  AboutContent,
  FaqItem,
  GlobalSettings,
  HeroContent,
  PortfolioItem,
  ProcessItem,
  ServiceItem,
  TestimonialItem,
} from "@/types/content";

import { api } from "../api";

/** The five ordered collections the dashboard can add to and remove from. */
export type CollectionKey = "services" | "process" | "portfolio" | "testimonials" | "faq";

export interface CollectionItemMap {
  services: ServiceItem;
  process: ProcessItem;
  portfolio: PortfolioItem;
  testimonials: TestimonialItem;
  faq: FaqItem;
}

/** The non-repeating content sections. */
export interface SectionMap {
  hero: HeroContent;
  about: AboutContent;
  settings: GlobalSettings;
}

/*
 * Granular per-resource CRUD.
 *
 * The dashboard's Save button uses the bulk `saveSiteContent` instead — one
 * request, one revalidation, no half-published state. These are here for
 * scripted edits, future inline-save UX, and anything that needs to touch a
 * single record without publishing the whole document.
 */

export async function listCollection<K extends CollectionKey>(
  collection: K,
): Promise<CollectionItemMap[K][]> {
  const { data } = await api.get<CollectionItemMap[K][]>(`/admin/${collection}`);
  return data;
}

export async function createCollectionItem<K extends CollectionKey>(
  collection: K,
  payload: Omit<CollectionItemMap[K], "id">,
): Promise<CollectionItemMap[K]> {
  const { data } = await api.post<CollectionItemMap[K]>(`/admin/${collection}`, payload);
  return data;
}

export async function updateCollectionItem<K extends CollectionKey>(
  collection: K,
  id: string,
  payload: Partial<Omit<CollectionItemMap[K], "id">>,
): Promise<CollectionItemMap[K]> {
  const { data } = await api.put<CollectionItemMap[K]>(`/admin/${collection}/${id}`, payload);
  return data;
}

export async function deleteCollectionItem(collection: CollectionKey, id: string): Promise<void> {
  await api.delete(`/admin/${collection}/${id}`);
}

/** Persist a new display order. Pass every id, in the order they should render. */
export async function reorderCollection<K extends CollectionKey>(
  collection: K,
  ids: string[],
): Promise<CollectionItemMap[K][]> {
  const { data } = await api.put<CollectionItemMap[K][]>(`/admin/${collection}/reorder`, { ids });
  return data;
}

/** Update one singleton section: hero, about, or settings. */
export async function updateSection<K extends keyof SectionMap>(
  section: K,
  payload: Partial<SectionMap[K]>,
): Promise<SectionMap[K]> {
  const { data } = await api.put<SectionMap[K]>(`/admin/sections/${section}`, payload);
  return data;
}
