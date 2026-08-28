import type { MessageDraft } from "@/types/message";

import { api } from "../api";

/**
 * Submit the public contact form.
 *
 * Rate limited server-side to 5 submissions per 15 minutes per IP, which
 * surfaces here as a 429 with a readable message.
 */
export async function sendMessage(draft: MessageDraft): Promise<{ message: string }> {
  const { data } = await api.post<{ message: string }>("/public/messages", draft);
  return data;
}
