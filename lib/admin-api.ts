import { apiFetch } from "./api";
import type { EventItem } from "@/types/event";
import { normalizeEventsResponse } from "./event-utils";
import type {
  BackendApplication,
  BackendCertificate,
  BackendPayment,
} from "@/types/profile";

export interface AdminUserRecord {
  id: string;
  email: string;
  full_name: string;
  role: "member" | "admin" | "finance" | string;
  is_active: boolean;
  created_at?: string | null;
  updated_at?: string | null;
}

export interface AdminStatsResponse {
  users?: {
    total?: number;
    active?: number;
    members?: number;
    admins?: number;
    finance?: number;
    byRole?: Record<string, number>;
  };
  applications?: {
    total?: number;
    pending?: number;
    approved?: number;
    rejected?: number;
    byCategory?: Array<{ category?: string; title?: string; count: number }>;
    byStatus?: Record<string, number>;
  };
  certificates?: {
    total?: number;
    active?: number;
    valid?: number;
    expired?: number;
    revoked?: number;
    expiringSoon?: number;
  };
  recentApplications?: BackendApplication[];
}

export interface FinanceRevenueByMethodItem {
  method: string;
  total?: number;
  amount?: number;
  revenue?: number;
  count?: number;
}

export interface FinanceMonthlyRevenueItem {
  month: string;
  total?: number;
  revenue?: number;
  amount?: number;
  count?: number;
}

export interface FinanceSummaryResponse {
  totalRevenue: number;
  pendingAmount: number;
  paidCount: number;
  pendingCount: number;
  failedCount: number;
  revenueByMethod?:
    | FinanceRevenueByMethodItem[]
    | Record<string, number | { total?: number; count?: number }>;
  monthlyRevenue?:
    | FinanceMonthlyRevenueItem[]
    | Record<string, number>;
  recentTransactions?: BackendPayment[];
}

export interface EventMutationPayload {
  event_name: string;
  description?: string | null;
  image_url?: string | null;
  registration_url?: string | null;
  organization_name?: string | null;
  event_date?: string | null;
}

function normalizeArray<T>(data: unknown, keys: string[]): T[] {
  if (Array.isArray(data)) return data as T[];
  if (data && typeof data === "object") {
    const rec = data as Record<string, unknown>;
    for (const key of keys) {
      if (Array.isArray(rec[key])) return rec[key] as T[];
    }
  }
  return [];
}

function buildQuery(params?: Record<string, string | undefined | null>): string {
  if (!params) return "";
  const qs = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== null && v.trim() !== "" && v !== "All") {
      qs.set(k, v.trim());
    }
  }
  const str = qs.toString();
  return str ? `?${str}` : "";
}

// ============================================================
// Admin Stats & Finance Summary
// ============================================================

export async function fetchAdminStats(): Promise<AdminStatsResponse> {
  return apiFetch<AdminStatsResponse>("/admin/stats", { method: "GET" });
}

export async function fetchFinanceSummary(): Promise<FinanceSummaryResponse> {
  return apiFetch<FinanceSummaryResponse>("/finance/summary", { method: "GET" });
}

// ============================================================
// Applications Management
// ============================================================

export async function fetchAdminApplications(filters?: {
  status?: string;
  category?: string;
  search?: string;
}): Promise<BackendApplication[]> {
  const qs = buildQuery(filters);
  const data = await apiFetch<unknown>(`/applications${qs}`, { method: "GET" });
  return normalizeArray<BackendApplication>(data, ["applications", "data"]);
}

export async function reviewApplication(
  applicationId: string,
  payload: { status: "approved" | "rejected"; rejection_reason?: string }
): Promise<BackendApplication> {
  const data = await apiFetch<BackendApplication | { application: BackendApplication }>(
    `/applications/${encodeURIComponent(applicationId)}/review`,
    {
      method: "PATCH",
      body: payload as Record<string, unknown>,
    }
  );
  if (data && typeof data === "object" && "application" in data && data.application) {
    return data.application;
  }
  return data as BackendApplication;
}

export async function setApplicationFee(
  applicationId: string,
  payload: { amount: number; waive_immediately?: boolean; note?: string }
): Promise<unknown> {
  return apiFetch<unknown>(
    `/applications/${encodeURIComponent(applicationId)}/set-fee`,
    {
      method: "PATCH",
      body: payload as Record<string, unknown>,
    }
  );
}

// ============================================================
// Payments Management (Admin & Finance)
// ============================================================

export async function fetchAllPayments(filters?: {
  status?: string;
  method?: string;
}): Promise<BackendPayment[]> {
  const qs = buildQuery(filters);
  const data = await apiFetch<unknown>(`/payments${qs}`, { method: "GET" });
  return normalizeArray<BackendPayment>(data, ["payments", "data"]);
}

export async function confirmManualPayment(
  paymentId: string,
  payload: { method: string; reference: string }
): Promise<{ payment?: BackendPayment; certificate?: BackendCertificate }> {
  return apiFetch<{ payment?: BackendPayment; certificate?: BackendCertificate }>(
    `/payments/${encodeURIComponent(paymentId)}/confirm`,
    {
      method: "PATCH",
      body: payload as Record<string, unknown>,
    }
  );
}

// ============================================================
// Certificates Management
// ============================================================

export async function revokeCertificate(
  certificateId: string,
  revoked_reason: string
): Promise<BackendCertificate> {
  return apiFetch<BackendCertificate>(
    `/certificates/${encodeURIComponent(certificateId)}/revoke`,
    {
      method: "PATCH",
      body: { revoked_reason },
    }
  );
}

// ============================================================
// Users Management
// ============================================================

export async function fetchAdminUsers(filters?: {
  role?: string;
  search?: string;
}): Promise<AdminUserRecord[]> {
  const qs = buildQuery(filters);
  const data = await apiFetch<unknown>(`/users${qs}`, { method: "GET" });
  return normalizeArray<AdminUserRecord>(data, ["users", "data"]);
}

export async function updateAdminUser(
  userId: string,
  payload: { role?: "member" | "admin" | "finance"; is_active?: boolean }
): Promise<AdminUserRecord> {
  const data = await apiFetch<AdminUserRecord | { user: AdminUserRecord }>(
    `/users/${encodeURIComponent(userId)}`,
    {
      method: "PATCH",
      body: payload as Record<string, unknown>,
    }
  );
  if (data && typeof data === "object" && "user" in data && data.user) {
    return data.user;
  }
  return data as AdminUserRecord;
}

// ============================================================
// Events Management
// ============================================================

export async function fetchAdminEvents(): Promise<EventItem[]> {
  const data = await apiFetch<unknown>("/events", { method: "GET" });
  return normalizeEventsResponse(data);
}

export async function createAdminEvent(
  payload: EventMutationPayload
): Promise<EventItem> {
  const data = await apiFetch<EventItem | { event: EventItem }>("/events", {
    method: "POST",
    body: payload as unknown as Record<string, unknown>,
  });
  if (data && typeof data === "object" && "event" in data && data.event) {
    return data.event;
  }
  return data as EventItem;
}

export async function updateAdminEvent(
  eventId: string,
  payload: Partial<EventMutationPayload>
): Promise<EventItem> {
  const data = await apiFetch<EventItem | { event: EventItem }>(
    `/events/${encodeURIComponent(eventId)}`,
    {
      method: "PATCH",
      body: payload as unknown as Record<string, unknown>,
    }
  );
  if (data && typeof data === "object" && "event" in data && data.event) {
    return data.event;
  }
  return data as EventItem;
}

export async function deleteAdminEvent(eventId: string): Promise<void> {
  await apiFetch<unknown>(`/events/${encodeURIComponent(eventId)}`, {
    method: "DELETE",
  });
}

// ============================================================
// Expenses Management (Finance & Admin)
// ============================================================

export interface BackendExpense {
  id: string;
  description: string;
  category: string;
  amount: number;
  currency: string;
  expense_date: string;
  recorded_by?: string | null;
  created_at?: string;
}

export async function fetchExpenses(filters?: {
  startDate?: string;
  endDate?: string;
  category?: string;
}): Promise<BackendExpense[]> {
  const qs = buildQuery(filters);
  const data = await apiFetch<unknown>(`/expenses${qs}`, { method: "GET" });
  return normalizeArray<BackendExpense>(data, ["expenses", "data"]);
}

export async function createExpense(payload: {
  description: string;
  category: string;
  amount: number;
  expense_date: string;
  currency?: string;
}): Promise<BackendExpense> {
  return apiFetch<BackendExpense>("/expenses", {
    method: "POST",
    body: payload as Record<string, unknown>,
  });
}

export async function deleteExpense(expenseId: string): Promise<void> {
  await apiFetch<unknown>(`/expenses/${encodeURIComponent(expenseId)}`, {
    method: "DELETE",
  });
}

