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

export function getStoredAuthUser(): AuthUser | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(AUTH_USER_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as AuthUser;
  } catch {
    return null;
  }
}

export function setStoredAuthUser(user: AuthUser): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(AUTH_USER_STORAGE_KEY, JSON.stringify(user));
  } catch {
    // Ignore storage errors
  }
}

export function saveAuthSession(token: string, user: AuthUser): void {
  setStoredAuthToken(token);
  setStoredAuthUser(user);
}

export function clearAuthSession(): void {
  clearStoredAuth();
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
  saveAuthSession(data.token, data.user);
  return data;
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
  saveAuthSession(data.token, data.user);
  return data;
}

export async function fetchCurrentUser(): Promise<AuthUser> {
  const user = await apiFetch<AuthUser>("/auth/me", {
    method: "GET",
  });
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
  const user =
    response && typeof response === "object" && "user" in response && response.user
      ? response.user
      : (response as AuthUser);
  setStoredAuthUser(user);
  return user;
}

export { getStoredAuthToken };
