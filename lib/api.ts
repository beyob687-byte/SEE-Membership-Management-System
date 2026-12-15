const DEFAULT_API_URL = "https://see-backend-1.onrender.com/api";

export const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL || DEFAULT_API_URL
).replace(/\/+$/, "");

/**
 * Resolves the origin/root of the backend API server (e.g. "https://see-backend-1.onrender.com")
 * so static uploads such as `storage_path` can be linked directly.
 */
export const API_ORIGIN = (() => {
  try {
    return new URL(API_BASE_URL).origin;
  } catch {
    return API_BASE_URL.replace(/\/api\/?$/, "");
  }
})();

export const AUTH_TOKEN_STORAGE_KEY = "see_auth_token";
export const AUTH_USER_STORAGE_KEY = "see_auth_user";

export function getStoredAuthToken(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(AUTH_TOKEN_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function setStoredAuthToken(token: string): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(AUTH_TOKEN_STORAGE_KEY, token);
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

export function clearStoredAuth(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(AUTH_TOKEN_STORAGE_KEY);
    window.localStorage.removeItem(AUTH_USER_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

/**
 * Builds an absolute URL for a backend-hosted file path (such as `uploads/...`).
 */
export function getBackendAssetUrl(storagePath?: string | null): string {
  if (!storagePath) return "";
  const trimmed = storagePath.trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  const normalized = trimmed.replace(/^\/+/, "");
  return `${API_ORIGIN}/${normalized}`;
}

export interface ApiErrorPayload {
  error?: string;
  message?: string;
  details?: unknown;
}

/**
 * Extracts a field -> message map from common Express/Zod `details` formats.
 */
function parseFieldErrors(details: unknown): Record<string, string> {
  const map: Record<string, string> = {};
  if (!details) return map;

  if (Array.isArray(details)) {
    for (const item of details) {
      if (item && typeof item === "object") {
        const record = item as Record<string, unknown>;
        const message =
          typeof record.message === "string"
            ? record.message
            : typeof record.msg === "string"
              ? record.msg
              : "";
        if (!message) continue;

        let field = "";
        if (Array.isArray(record.path)) {
          field = record.path.map(String).join(".");
        } else if (typeof record.path === "string") {
          field = record.path;
        } else if (typeof record.field === "string") {
          field = record.field;
        } else if (typeof record.param === "string") {
          field = record.param;
        }

        if (field && !map[field]) {
          map[field] = message;
        }
      }
    }
    return map;
  }

  if (typeof details === "object") {
    const record = details as Record<string, unknown>;
    // Handle Zod flatten() shape: { fieldErrors: { ... }, formErrors: [...] }
    const nestedFieldErrors =
      record.fieldErrors && typeof record.fieldErrors === "object"
        ? (record.fieldErrors as Record<string, unknown>)
        : record;

    for (const [key, value] of Object.entries(nestedFieldErrors)) {
      if (typeof value === "string" && value.trim()) {
        map[key] = value.trim();
      } else if (Array.isArray(value) && typeof value[0] === "string") {
        map[key] = value[0];
      }
    }
  }

  return map;
}

function formatErrorMessage(payload: ApiErrorPayload | null, status: number): string {
  if (payload) {
    const base =
      (typeof payload.error === "string" && payload.error.trim()) ||
      (typeof payload.message === "string" && payload.message.trim()) ||
      "";

    if (typeof payload.details === "string" && payload.details.trim()) {
      return base ? `${base}: ${payload.details.trim()}` : payload.details.trim();
    }

    const fieldErrors = parseFieldErrors(payload.details);
    const firstFieldMsg = Object.values(fieldErrors)[0];
    if (base && firstFieldMsg && !base.includes(firstFieldMsg)) {
      return `${base} (${firstFieldMsg})`;
    }
    if (base) return base;
    if (firstFieldMsg) return firstFieldMsg;
  }

  if (status === 401) return "Your session has expired. Please sign in again.";
  if (status === 403) return "You do not have permission to perform this action.";
  if (status === 404) return "The requested resource was not found.";
  if (status >= 500) return "Server error. Please try again shortly.";
  return `Request failed with status ${status}.`;
}

export class ApiError extends Error {
  status: number;
  details?: unknown;
  fieldErrors: Record<string, string>;

  constructor(
    message: string,
    status: number,
    details?: unknown,
    fieldErrors?: Record<string, string>
  ) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.details = details;
    this.fieldErrors = fieldErrors ?? parseFieldErrors(details);
  }
}

export interface ApiFetchOptions extends Omit<RequestInit, "body"> {
  body?: BodyInit | Record<string, unknown> | null;
  /** Set to false for public endpoints that should not attach a Bearer token. Defaults to true. */
  auth?: boolean;
  /** Optional explicit token override (otherwise reads from localStorage in browser). */
  token?: string | null;
}

/**
 * Typed fetch wrapper for the SEE Express + Prisma backend API.
 * - Prefixes relative paths with API_BASE_URL.
 * - Attaches Authorization: Bearer <token> from localStorage in the browser.
 * - Preserves automatic multipart boundary headers when body is FormData.
 * - Parses `{ error, details }` responses into typed ApiError instances.
 */
export async function apiFetch<T>(
  path: string,
  options: ApiFetchOptions = {}
): Promise<T> {
  const { auth = true, token: explicitToken, headers: initHeaders, body, ...rest } = options;

  const url = /^https?:\/\//i.test(path)
    ? path
    : `${API_BASE_URL}${path.startsWith("/") ? path : `/${path}`}`;

  const headers = new Headers(initHeaders);
  headers.set("Accept", "application/json");

  const isFormData =
    typeof FormData !== "undefined" && body instanceof FormData;

  let resolvedBody: BodyInit | null | undefined;
  if (isFormData) {
    // Never set Content-Type manually for FormData so the browser sets the boundary.
    headers.delete("Content-Type");
    resolvedBody = body;
  } else if (
    body !== undefined &&
    body !== null &&
    typeof body === "object" &&
    !(body instanceof Blob) &&
    !(body instanceof URLSearchParams) &&
    !(body instanceof ArrayBuffer) &&
    !ArrayBuffer.isView(body)
  ) {
    if (!headers.has("Content-Type")) {
      headers.set("Content-Type", "application/json");
    }
    resolvedBody = JSON.stringify(body);
  } else {
    resolvedBody = body as BodyInit | null | undefined;
  }

  if (auth) {
    const token = explicitToken ?? getStoredAuthToken();
    if (token && !headers.has("Authorization")) {
      headers.set("Authorization", `Bearer ${token}`);
    }
  }

  let response: Response;
  try {
    response = await fetch(url, {
      ...rest,
      headers,
      body: resolvedBody,
    });
  } catch {
    throw new ApiError(
      "Could not reach the SEE backend server. Please check your connection and try again.",
      0
    );
  }

  if (response.status === 204) {
    return undefined as T;
  }

  const contentType = response.headers.get("content-type") || "";
  const isJson = contentType.includes("application/json");

  let parsedBody: unknown = null;
  if (isJson) {
    try {
      parsedBody = await response.json();
    } catch {
      parsedBody = null;
    }
  } else {
    const text = await response.text().catch(() => "");
    if (text) {
      try {
        parsedBody = JSON.parse(text);
      } catch {
        parsedBody = { error: text };
      }
    }
  }

  if (!response.ok) {
    const payload =
      parsedBody && typeof parsedBody === "object"
        ? (parsedBody as ApiErrorPayload)
        : null;
    const message = formatErrorMessage(payload, response.status);
    throw new ApiError(message, response.status, payload?.details);
  }

  return parsedBody as T;
}
