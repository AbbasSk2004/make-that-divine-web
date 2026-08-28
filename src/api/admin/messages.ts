import type { Message } from "@/types/message";

import { api } from "../api";

/** Newest first, as returned by the API. */
export async function getMessages(): Promise<Message[]> {
  const { data } = await api.get<Message[]>("/admin/messages");
  return data;
}

/** Pass `isRead` to toggle in either direction; defaults to marking as read. */
export async function markMessageAsRead(id: string, isRead = true): Promise<Message> {
  const { data } = await api.patch<Message>(`/admin/messages/${id}`, { isRead });
  return data;
}

export async function deleteMessage(id: string): Promise<void> {
  await api.delete(`/admin/messages/${id}`);
}
