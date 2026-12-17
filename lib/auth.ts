import {
  apiFetch,
  AUTH_USER_STORAGE_KEY,
  clearStoredAuth,
  getStoredAuthToken,
  setStoredAuthToken,
} from "./api";
import { ROUTES } from "./routes";

export type UserRole = "member" | "admin" | "finance" | string;

export interface AuthUser {
  id: string;
  email: string;
  full_name: string;
  role: UserRole;
  is_active: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface AuthResponse {
  token: string;
  user: AuthUser;
}

export interface UpdateProfilePayload {
  full_name?: string;
  currentPassword?: string;
  newPassword?: string;
}

export const AUTH_CHANGE_EVENT = "see-auth-changed";

export function emitAuthChange(): void {
  if (typeof window === "undefined") return;
  try {
    window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));
  } catch {
    // Ignore event dispatch errors
  }
}

/**
 * Normalizes direct `AuthUser` objects and `{ user: AuthUser }` envelopes
 * (and heals previously stored wrapped payloads in localStorage).
 */
export function normalizeAuthUser(payload: unknown): AuthUser | null {
  let candidate: unknown = payload;
  let depth = 0;
  while (
    candidate &&
    typeof candidate === "object" &&
    "user" in candidate &&
    (candidate as Record<string, unknown>).user &&
    typeof (candidate as Record<string, unknown>).user === "object" &&
    depth < 3
  ) {
    candidate = (candidate as Record<string, unknown>).user;
    depth += 1;
  }

  if (!candidate || typeof candidate !== "object") return null;
  const rec = candidate as Record<string, unknown>;
  if (typeof rec.id !== "string" || !rec.id.trim()) return null;
  if (typeof rec.email !== "string" || !rec.email.trim()) return null;

  const role =
    typeof rec.role === "string" && rec.role.trim() ? rec.role.trim() : "member";

  return {
    id: rec.id,
    email: rec.email,
    full_name: typeof rec.full_name === "string" ? rec.full_name : "",
    role,
    is_active: typeof rec.is_active === "boolean" ? rec.is_active : true,
    ...(typeof rec.created_at === "string" ? { created_at: rec.created_at } : {}),
    ...(typeof rec.updated_at === "string" ? { updated_at: rec.updated_at } : {}),
  };
}

export function getStoredAuthUser(): AuthUser | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(AUTH_USER_STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    const normalized = normalizeAuthUser(parsed);
    if (
      normalized &&
      parsed &&
      typeof parsed === "object" &&
      "user" in (parsed as Record<string, unknown>)
    ) {
      // Auto-heal wrapped user payloads stored by older sessions
      window.localStorage.setItem(AUTH_USER_STORAGE_KEY, JSON.stringify(normalized));
    }
    return normalized;
  } catch {
    return null;
  }
}

export function setStoredAuthUser(user: AuthUser): void {
  if (typeof window === "undefined") return;
  const normalized = normalizeAuthUser(user);
  if (!normalized) return;
  try {
    window.localStorage.setItem(AUTH_USER_STORAGE_KEY, JSON.stringify(normalized));
  } catch {
    // Ignore storage errors
  }
}

export function saveAuthSession(token: string, user: AuthUser): void {
  const normalized = normalizeAuthUser(user);
  setStoredAuthToken(token);
  if (normalized) {
    setStoredAuthUser(normalized);
  }
  emitAuthChange();
}

export function clearAuthSession(): void {
  clearStoredAuth();
  emitAuthChange();
}

export function getDashboardRouteForRole(role?: string | null): string {
  if (role === "admin") return ROUTES.ADMIN;
  if (role === "finance") return ROUTES.FINANCE;
  return ROUTES.PROFILE;
}

export async function loginWithApi(
  email: string,
  password: string
): Promise<AuthResponse> {
  const data = await apiFetch<AuthResponse>("/auth/login", {
    method: "POST",
    auth: false,
    body: { email: email.trim(), password },
  });
  const normalizedUser = normalizeAuthUser(data.user) ?? data.user;
  saveAuthSession(data.token, normalizedUser);
  return { token: data.token, user: normalizedUser };
}

export async function registerWithApi(
  full_name: string,
  email: string,
  password: string
): Promise<AuthResponse> {
  const data = await apiFetch<AuthResponse>("/auth/register", {
    method: "POST",
    auth: false,
    body: {
      full_name: full_name.trim(),
      email: email.trim(),
      password,
    },
  });
  const normalizedUser = normalizeAuthUser(data.user) ?? data.user;
  saveAuthSession(data.token, normalizedUser);
  return { token: data.token, user: normalizedUser };
}

export async function fetchCurrentUser(): Promise<AuthUser> {
  const response = await apiFetch<AuthUser | { user: AuthUser }>("/auth/me", {
    method: "GET",
  });
  const user = normalizeAuthUser(response);
  if (!user) {
    throw new Error("Invalid user profile payload returned from /auth/me");
  }
  setStoredAuthUser(user);
  return user;
}

export async function updateCurrentUser(
  payload: UpdateProfilePayload
): Promise<AuthUser> {
  const response = await apiFetch<AuthUser | { user: AuthUser }>("/auth/me", {
    method: "PATCH",
    body: payload as Record<string, unknown>,
  });
  const user = normalizeAuthUser(response);
  if (!user) {
    throw new Error("Invalid user profile payload returned from PATCH /auth/me");
  }
  setStoredAuthUser(user);
  return user;
}

export { getStoredAuthToken };
