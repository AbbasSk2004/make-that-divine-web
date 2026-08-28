import { api } from "../api";

export interface AdminProfile {
  id: string;
  name: string;
  role: string;
  email: string;
}

/** Signs in and receives the httpOnly session cookie. */
export async function login(email: string, password: string): Promise<AdminProfile> {
  const { data } = await api.post<AdminProfile>("/admin/auth/login", { email, password });
  return data;
}

export async function logout(): Promise<void> {
  await api.post("/admin/auth/logout");
}

/** Resolves the signed-in admin, or throws a 401 when there is no session. */
export async function fetchCurrentAdmin(): Promise<AdminProfile> {
  const { data } = await api.get<AdminProfile>("/admin/auth/me");
  return data;
}

/** Omit or empty `password` to leave the current one unchanged. */
export async function updateAdminProfile(payload: {
  name?: string;
  role?: string;
  email?: string;
  password?: string;
}): Promise<AdminProfile> {
  const { data } = await api.put<AdminProfile>("/admin/auth/profile", payload);
  return data;
}
