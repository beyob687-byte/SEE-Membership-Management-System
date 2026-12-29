import type {
  BackendExpense,
  FinanceSummaryResponse,
} from "@/lib/admin-api";
import type { BackendMembershipType } from "@/lib/membership";
import type { BackendApplication, BackendPayment } from "@/types/profile";
import { calculateMembershipExpiryDate } from "./calculations";
import type {
  FinanceExpense,
  FinanceMembershipCategoryGroup,
  FinanceOverviewSummary,
  FinanceTransaction,
  MonthlyRevenue,
} from "../../types/finance/finance";

function formatCategoryLabel(raw?: string | null): string {
  if (!raw) return "Other";
  return raw
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function getOrganizationNameFromDetails(details: unknown): string | null {
  if (!details) return null;
  let obj: Record<string, unknown> | null = null;
  if (typeof details === "string") {
    try {
      const parsed = JSON.parse(details);
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        obj = parsed as Record<string, unknown>;
      }
    } catch {
      return null;
    }
  } else if (typeof details === "object" && !Array.isArray(details)) {
    obj = details as Record<string, unknown>;
  }
  if (!obj) return null;

  for (const key of [
    "organizationName",
    "organization_name",
    "enterpriseName",
    "enterprise_name",
    "companyName",
    "company_name",
    "institutionName",
  ]) {
    const val = obj[key];
    if (typeof val === "string" && val.trim().length > 0) {
      return val.trim();
    }
  }
  return null;
}

export function mapMembershipsToCategoryGroups(
  memberships: BackendMembershipType[]
): FinanceMembershipCategoryGroup[] {
  const groupMap = new Map<string, FinanceMembershipCategoryGroup>();

  for (const item of memberships) {
    if (item.is_active === false) continue;
    const catKey = item.category || "other";
    const existing = groupMap.get(catKey) ?? {
      id: catKey,
      name: formatCategoryLabel(catKey),
      subcategories: [],
    };
    existing.subcategories.push({
      id: String(item.id),
      name: item.title,
      fee: Number(item.annual_fee ?? 0),
      currency: item.currency === "USD" ? "USD" : "ETB",
      description: item.fee_note ?? undefined,
    });
    groupMap.set(catKey, existing);
  }

  return Array.from(groupMap.values());
}

export function mapPaymentsToTransactions(
  payments: BackendPayment[]
): FinanceTransaction[] {
  const paidPayments = payments.filter((p) => {
    const s = (p.status || "").toLowerCase();
    return s === "paid" || s === "completed";
  });

  return paidPayments
    .map((p) => {
      const paymentDate = (p.paid_at || p.created_at || new Date().toISOString()).slice(0, 10);
      const expiryDate = p.expires_at
        ? p.expires_at.slice(0, 10)
        : calculateMembershipExpiryDate(paymentDate);

      const app = p.applications as
        | (BackendPayment["applications"] & {
            details?: unknown;
            user_id?: string;
          })
        | null
        | undefined;

      const mainCat = formatCategoryLabel(app?.membership_types?.category);
      const subCat = app?.membership_types?.title || "Membership";
      const orgName = getOrganizationNameFromDetails(app?.details);

      return {
        id: p.id,
        reference: p.reference || p.tx_ref || p.id.slice(0, 12).toUpperCase(),
        memberName: orgName || app?.full_name || "Member",
        memberId: app?.user_id || app?.id || p.application_id || "—",
        organizationName: orgName,
        mainCategory: mainCat,
        category: subCat,
        amount: Number(p.amount ?? 0),
        currency: p.currency || "ETB",
        paymentMethod: p.method || p.payment_method || "Online / Chapa",
        paymentDate,
        membershipStartDate: paymentDate,
        membershipExpiryDate: expiryDate,
      };
    })
    .sort(
      (a, b) =>
        new Date(b.paymentDate).getTime() - new Date(a.paymentDate).getTime()
    );
}

export function mapSummaryToOverview(
  summary: FinanceSummaryResponse | null,
  transactions: FinanceTransaction[],
  now: Date = new Date()
): FinanceOverviewSummary {
  const totalCollected = summary
    ? Number(summary.totalRevenue ?? 0)
    : transactions.reduce((sum, t) => sum + t.amount, 0);

  const outstandingBalance = summary ? Number(summary.pendingAmount ?? 0) : 0;
  const expectedRevenue = totalCollected + outstandingBalance;

  const currentMonth = `${now.getFullYear()}-${String(
    now.getMonth() + 1
  ).padStart(2, "0")}`;

  const collectedThisMonth = transactions
    .filter((t) => t.paymentDate.slice(0, 7) === currentMonth)
    .reduce((sum, t) => sum + t.amount, 0);

  return {
    totalCollected,
    expectedRevenue,
    outstandingBalance,
    collectedThisMonth,
  };
}

export function mapSummaryToMonthlyRevenue(
  summary: FinanceSummaryResponse | null,
  transactions: FinanceTransaction[]
): MonthlyRevenue[] {
  if (Array.isArray(summary?.monthlyRevenue) && summary.monthlyRevenue.length > 0) {
    return summary.monthlyRevenue
      .map((item) => ({
        month: item.month,
        revenue: Number(item.amount ?? item.revenue ?? item.total ?? 0),
      }))
      .sort((a, b) => a.month.localeCompare(b.month));
  }

  const map = new Map<string, number>();
  for (const t of transactions) {
    const m = t.paymentDate.slice(0, 7);
    map.set(m, (map.get(m) ?? 0) + t.amount);
  }
  return Array.from(map.entries())
    .map(([month, revenue]) => ({ month, revenue }))
    .sort((a, b) => a.month.localeCompare(b.month));
}

export function mapBackendExpenses(rows: BackendExpense[]): FinanceExpense[] {
  return rows.map((r) => ({
    id: r.id,
    description: r.description,
    category: r.category,
    amount: Number(r.amount ?? 0),
    expenseDate: (r.expense_date || "").slice(0, 10),
    currency: r.currency === "USD" ? "USD" : "ETB",
  }));
}

export function getApprovedAppsNeedingFee(
  applications: BackendApplication[]
): BackendApplication[] {
  return applications.filter((app) => {
    if ((app.status || "").toLowerCase() !== "approved") return false;
    const payments = Array.isArray(app.payments) ? app.payments : [];
    return payments.length === 0;
  });
}
