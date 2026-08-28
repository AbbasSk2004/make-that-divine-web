import axios from "axios";

/** Base URL of the Express content API, without a trailing slash. */
export const API_BASE_URL = (process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/$/, "");

if (!API_BASE_URL) {
  console.warn(
    "[api] NEXT_PUBLIC_API_URL is not set — API calls will fail. Set it in .env.local (local dev) or the hosting environment (Vercel).",
  );
}

/**
 * Shared Axios instance for browser-side calls (the admin dashboard).
 *
 * `withCredentials` is what lets the httpOnly session cookie ride along on
 * cross-origin requests — without it every admin call would 401.
 *
 * Server-rendered public data does NOT go through here: Axios bypasses the
 * Next.js data cache, so `src/api/public/*` uses native `fetch` instead.
 */
export const api = axios.create({
  baseURL: `${API_BASE_URL}/api`,
  withCredentials: true,
  headers: { "Content-Type": "application/json" },
  timeout: 30_000,
});

/** Pull the API's `{ message }` out of a failed request for display. */
export function apiErrorMessage(error: unknown, fallback = "Something went wrong."): string {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data as { message?: string } | undefined;
    return data?.message ?? error.message ?? fallback;
  }
  return error instanceof Error ? error.message : fallback;
}

/** True when the API rejected the request for lack of a valid session. */
export function isUnauthorized(error: unknown): boolean {
  return axios.isAxiosError(error) && error.response?.status === 401;
}
