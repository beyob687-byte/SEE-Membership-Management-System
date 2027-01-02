import { getBackendAssetUrl } from "@/lib/api";
import type { AdminStatsResponse, AdminUserRecord } from "@/lib/admin-api";
import type { EventItem } from "@/types/event";
import type {
  BackendApplication,
  BackendCertificate,
  BackendDocument,
  BackendPayment,
} from "@/types/profile";

export interface AdminDocumentLink {
  id: string;
  label: string;
  fileName: string;
  url: string;
}

export interface AdminApplicationView {
  id: string;
  raw: BackendApplication;
  initials: string;
  name: string;
  applicantName: string;
  city: string;
  region: string;
  address: string;
  type: "New" | "Renewal";
  category: string;
  subcategory: string;
  licenseNumber: string;
  establishedDate: string;
  legalForm: string;
  representative: {
    name: string;
    role: string;
    email: string;
    phone: string;
  };
  socialMission: string;
  profitReinvestmentClause: string;
  paymentId: string | null;
  paymentRef: string;
  paymentStatus: "Paid" | "Pending" | "Failed" | "N/A";
  annualFee: string;
  annualFeeNumber: number;
  hasPendingPayment: boolean;
  hasPaidPayment: boolean;
  certificate: BackendCertificate | null;
  documents: AdminDocumentLink[];
  submitted: string;
  submittedIso: string;
  appStatus: "Pending" | "Approved" | "Rejected";
  rawStatus: string;
  rejectionReason: string | null;
}

export interface AdminMemberView {
  userId: string;
  isActive: boolean;
  initials: string;
  name: string;
  accountName: string;
  email: string;
  phone: string;
  city: string;
  region: string;
  address: string;
  category: string;
  licenseNumber: string;
  establishedDate: string;
  legalForm: string;
  memberSince: string;
  renewalDate: string;
  membershipStatus: "Active" | "Expiring Soon" | "Expired" | "Revoked" | "Suspended" | "Pending";
  annualFee: string;
  feeStatus: "Paid" | "Pending" | "Failed" | "N/A";
  employeesCount: number | null;
  representative: {
    name: string;
    role: string;
    email: string;
    phone: string;
  };
  socialMission: string;
  profitReinvestmentClause: string;
  certificateId: string | null;
  certificateNumber: string | null;
  verificationCode: string | null;
  certificateStatus: string | null;
  applicationId: string | null;
  applicationStatus: "Pending" | "Approved" | "Rejected" | null;
  pendingPaymentId: string | null;
  hasPaidPayment: boolean;
  documents: AdminDocumentLink[];
}

export interface AdminNotificationItem {
  id: string;
  category: "member_registration" | "member_expiry" | "payment_pending" | "system";
  title: string;
  description: string;
  timestamp: string;
  isRead: boolean;
  actionLabel: string;
  actionHref: string;
  badgeText: string;
}

const CATEGORY_COLORS = ["#163149", "#bb853d", "#293c48", "#4a6b82", "#99a1af"];

export function parseDetailsObject(
  details: Record<string, unknown> | string | null | undefined
): Record<string, unknown> {
  if (!details) return {};
  if (typeof details === "string") {
    try {
      const parsed = JSON.parse(details);
      return parsed && typeof parsed === "object" && !Array.isArray(parsed)
        ? (parsed as Record<string, unknown>)
        : {};
    } catch {
      return {};
    }
  }
  if (typeof details === "object" && !Array.isArray(details)) {
    return details;
  }
  return {};
}

export function pickString(
  obj: Record<string, unknown>,
  keys: string[],
  fallback = "—"
): string {
  for (const key of keys) {
    const val = obj[key];
    if (typeof val === "string" && val.trim().length > 0) {
      return val.trim();
    }
    if (typeof val === "number" && Number.isFinite(val)) {
      return String(val);
    }
  }
  return fallback;
}

export function getInitials(name: string): string {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return "SE";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function formatShortDate(dateStr?: string | null): string {
  if (!dateStr) return "—";
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
}

export function formatEtbAmount(amount: number | string | null | undefined): string {
  const num = Number(amount ?? 0);
  if (!Number.isFinite(num)) return "ETB 0";
  return `ETB ${num.toLocaleString("en-US", { maximumFractionDigits: 2 })}`;
}

export function normalizePaymentCertificate(
  payment: BackendPayment | undefined
): BackendCertificate | null {
  if (!payment?.certificates) return null;
  if (Array.isArray(payment.certificates)) {
    return payment.certificates[0] ?? null;
  }
  return payment.certificates;
}

export function mapDocumentLinks(docs?: BackendDocument[]): AdminDocumentLink[] {
  if (!Array.isArray(docs)) return [];
  return docs.map((doc) => ({
    id: doc.id,
    label: doc.doc_type || doc.document_type || doc.field_name || "Document",
    fileName: doc.file_name || doc.original_name || "Uploaded file",
    url: getBackendAssetUrl(doc.storage_path),
  }));
}

export function mapApplicationToView(app: BackendApplication): AdminApplicationView {
  const details = parseDetailsObject(app.details);
  const orgName = pickString(
    details,
    [
      "organizationName",
      "organization_name",
      "enterpriseName",
      "enterprise_name",
      "companyName",
      "company_name",
      "institutionName",
      "institution_name",
    ],
    ""
  );
  const displayName = orgName || app.full_name || "Unnamed Applicant";

  const payments = Array.isArray(app.payments) ? app.payments : [];
  const latestPayment = payments[0];
  const paidPayment = payments.find(
    (p) => p.status?.toLowerCase() === "paid" || p.status?.toLowerCase() === "completed"
  );
  const pendingPayment = payments.find((p) => p.status?.toLowerCase() === "pending");
  const primaryPayment = paidPayment || latestPayment;

  let paymentStatus: AdminApplicationView["paymentStatus"] = "N/A";
  if (primaryPayment) {
    const s = primaryPayment.status?.toLowerCase();
    if (s === "paid" || s === "completed") paymentStatus = "Paid";
    else if (s === "pending") paymentStatus = "Pending";
    else if (s === "failed") paymentStatus = "Failed";
  }

  const feeNum = Number(
    primaryPayment?.amount ?? app.membership_types?.annual_fee ?? 0
  );

  const normalizedAppStatus = (app.status || "pending").toLowerCase();
  const appStatus: AdminApplicationView["appStatus"] =
    normalizedAppStatus === "approved"
      ? "Approved"
      : normalizedAppStatus === "rejected"
        ? "Rejected"
        : "Pending";

  const isRenewal = Boolean(details.isRenewal || details.renewalOf);

  return {
    id: app.id,
    raw: app,
    initials: getInitials(displayName),
    name: displayName,
    applicantName: app.full_name,
    city: pickString(details, ["city", "town", "woreda"], "—"),
    region: pickString(details, ["region", "state", "location"], "Unspecified"),
    address: pickString(details, ["address", "physicalAddress", "physical_address"], "—"),
    type: isRenewal ? "Renewal" : "New",
    category:
      app.membership_types?.title ||
      app.membership_types?.category ||
      "Membership",
    subcategory: app.membership_types?.subcategory || "",
    licenseNumber: pickString(
      details,
      ["tinNumber", "tin", "licenseNumber", "registrationNumber", "studentId"],
      app.national_id || "—"
    ),
    establishedDate: pickString(
      details,
      ["yearEstablished", "establishedDate", "foundedYear"],
      "—"
    ),
    legalForm: pickString(
      details,
      ["legalStatus", "legalForm", "organizationType", "sector"],
      app.membership_types?.category || "—"
    ),
    representative: {
      name: pickString(details, ["representativeName", "contactName"], app.full_name),
      role: pickString(
        details,
        ["representativeRole", "position", "title", "occupation"],
        "Applicant"
      ),
      email: app.email,
      phone: app.phone || "—",
    },
    socialMission: pickString(
      details,
      ["socialMission", "mission", "bio", "description", "impactSummary"],
      "No social mission statement provided in application details."
    ),
    profitReinvestmentClause: pickString(
      details,
      ["profitReinvestment", "profitReinvestmentClause", "governanceNotes"],
      app.membership_reasons && Array.isArray(app.membership_reasons) && app.membership_reasons.length > 0
        ? `Reasons: ${app.membership_reasons.join(", ")}`
        : "Standard SEE membership compliance declaration."
    ),
    paymentId: primaryPayment?.id ?? null,
    paymentRef: primaryPayment?.reference || primaryPayment?.tx_ref || "—",
    paymentStatus,
    annualFee: feeNum > 0 ? formatEtbAmount(feeNum) : app.membership_types?.fee_note || "Free / Waived",
    annualFeeNumber: feeNum,
    hasPendingPayment: Boolean(pendingPayment),
    hasPaidPayment: Boolean(paidPayment),
    certificate: normalizePaymentCertificate(paidPayment || latestPayment),
    documents: mapDocumentLinks(app.documents),
    submitted: formatShortDate(app.created_at),
    submittedIso: app.created_at || "",
    appStatus,
    rawStatus: app.status,
    rejectionReason: app.rejection_reason ?? null,
  };
}

export function buildMemberViews(
  users: AdminUserRecord[],
  applications: BackendApplication[]
): AdminMemberView[] {
  const appsByUser = new Map<string, BackendApplication[]>();
  for (const app of applications) {
    if (!app.user_id) continue;
    const list = appsByUser.get(app.user_id) ?? [];
    list.push(app);
    appsByUser.set(app.user_id, list);
  }

  return users.map((user) => {
    const userApps = appsByUser.get(user.id) ?? [];
    const approvedApp = userApps.find(
      (a) => a.status?.toLowerCase() === "approved"
    );
    const primaryApp = approvedApp || userApps[0] || null;
    const appView = primaryApp ? mapApplicationToView(primaryApp) : null;

    const cert = appView?.certificate ?? null;
    const paidPayment = primaryApp?.payments?.find(
      (p) => p.status?.toLowerCase() === "paid" || p.status?.toLowerCase() === "completed"
    );
    const pendingPayment = primaryApp?.payments?.find(
      (p) => p.status?.toLowerCase() === "pending"
    );
    const expiresAtStr = cert?.payments?.expires_at || paidPayment?.expires_at || null;
    const issuedAtStr = cert?.issued_at || paidPayment?.paid_at || user.created_at;

    let membershipStatus: AdminMemberView["membershipStatus"] = "Pending";
    if (!user.is_active) {
      membershipStatus = "Suspended";
    } else if (cert?.status?.toLowerCase() === "revoked") {
      membershipStatus = "Revoked";
    } else if (expiresAtStr) {
      const exp = new Date(expiresAtStr).getTime();
      const now = Date.now();
      const thirtyDays = 30 * 24 * 60 * 60 * 1000;
      if (exp < now) {
        membershipStatus = "Expired";
      } else if (exp - now <= thirtyDays) {
        membershipStatus = "Expiring Soon";
      } else {
        membershipStatus = "Active";
      }
    } else if (appView?.appStatus === "Approved" && appView.hasPaidPayment) {
      membershipStatus = "Active";
    }

    const details = primaryApp ? parseDetailsObject(primaryApp.details) : {};
    const empRaw = details.employeesCount ?? details.staffCount ?? details.teamSize;
    const empNum = Number(empRaw);

    const displayName = appView?.name || user.full_name || user.email;

    return {
      userId: user.id,
      isActive: user.is_active,
      initials: getInitials(displayName),
      name: displayName,
      accountName: user.full_name,
      email: user.email,
      phone: appView?.representative.phone || "—",
      city: appView?.city || "—",
      region: appView?.region || "Unspecified",
      address: appView?.address || "—",
      category: appView?.category || "No Application Yet",
      licenseNumber: appView?.licenseNumber || "—",
      establishedDate: appView?.establishedDate || "—",
      legalForm: appView?.legalForm || "—",
      memberSince: formatShortDate(issuedAtStr),
      renewalDate: formatShortDate(expiresAtStr),
      membershipStatus,
      annualFee: appView?.annualFee || "—",
      feeStatus: appView?.paymentStatus || "N/A",
      employeesCount: Number.isFinite(empNum) && empNum > 0 ? empNum : null,
      representative: appView?.representative || {
        name: user.full_name,
        role: "Account Holder",
        email: user.email,
        phone: "—",
      },
      socialMission:
        appView?.socialMission || "No membership application submitted yet.",
      profitReinvestmentClause:
        appView?.profitReinvestmentClause || "—",
      certificateId: cert?.id ?? null,
      certificateNumber: cert?.certificate_number ?? cert?.cert_number ?? null,
      verificationCode: cert?.verification_code ?? null,
      certificateStatus: cert?.status ?? null,
      applicationId: primaryApp?.id ?? null,
      applicationStatus: appView?.appStatus ?? null,
      pendingPaymentId: pendingPayment?.id ?? null,
      hasPaidPayment: Boolean(paidPayment),
      documents: appView?.documents ?? [],
    };
  });
}

export function buildDashboardChartData(
  stats: AdminStatsResponse | null,
  applications: AdminApplicationView[]
) {
  // Build monthly series for the last 12 months
  const now = new Date();
  const monthBuckets: Array<{ key: string; label: string; newReg: number; renewals: number }> = [];
  for (let i = 11; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    const label = d.toLocaleDateString("en-US", { month: "short" });
    monthBuckets.push({ key, label, newReg: 0, renewals: 0 });
  }
  const bucketMap = new Map(monthBuckets.map((b) => [b.key, b]));

  for (const app of applications) {
    if (!app.submittedIso) continue;
    const key = app.submittedIso.slice(0, 7);
    const bucket = bucketMap.get(key);
    if (!bucket) continue;
    if (app.type === "Renewal") {
      bucket.renewals += 1;
    } else {
      bucket.newReg += 1;
    }
  }

  // Categories
  const rawCats = stats?.applications?.byCategory ?? [];
  const totalCatCount = rawCats.reduce((sum, c) => sum + Number(c.count || 0), 0);
  const categoryItems = rawCats.map((c, idx) => {
    const count = Number(c.count || 0);
    return {
      name: c.category || c.title || "Other",
      count,
      percentage: totalCatCount > 0 ? Math.round((count / totalCatCount) * 100) : 0,
      color: CATEGORY_COLORS[idx % CATEGORY_COLORS.length],
    };
  });

  // Regional distribution from application details
  const regionMap = new Map<string, number>();
  for (const app of applications) {
    const reg = app.region || "Unspecified";
    regionMap.set(reg, (regionMap.get(reg) ?? 0) + 1);
  }
  const totalApps = applications.length || 1;
  const regionalDistribution = Array.from(regionMap.entries())
    .map(([region, count]) => ({
      region,
      count,
      percentage: Math.round((count / totalApps) * 100),
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 6);

  return {
    membershipActivity: {
      totalApplications: stats?.applications?.total ?? applications.length,
      growthRate: `${stats?.applications?.approved ?? 0} approved`,
      monthly: monthBuckets.map(({ label, newReg, renewals }) => ({
        month: label,
        newReg,
        renewals,
      })),
    },
    memberCategories: {
      totalMembers: stats?.users?.active ?? stats?.users?.total ?? totalCatCount,
      items: categoryItems,
    },
    regionalDistribution,
  };
}

export function buildAdminNotifications(
  applications: BackendApplication[],
  events: EventItem[],
  readIds: Set<string>
): AdminNotificationItem[] {
  const items: AdminNotificationItem[] = [];
  const now = Date.now();
  const thirtyDays = 30 * 24 * 60 * 60 * 1000;

  for (const app of applications) {
    const view = mapApplicationToView(app);
    if (view.appStatus === "Pending") {
      const id = `app-pending-${app.id}`;
      items.push({
        id,
        category: "member_registration",
        title: `Application Awaiting Review: ${view.name}`,
        description: `${view.applicantName} applied for ${view.category} (${view.representative.email}).`,
        timestamp: view.submitted,
        isRead: readIds.has(id),
        actionLabel: "Review Application",
        actionHref: "/admin/applications",
        badgeText: "Pending Review",
      });
    }

    if (view.hasPendingPayment && view.appStatus === "Approved") {
      const id = `pay-pending-${app.id}`;
      items.push({
        id,
        category: "payment_pending",
        title: `Approved — Awaiting Fee Payment: ${view.name}`,
        description: `${view.annualFee} fee is pending payment before certificate issuance.`,
        timestamp: view.submitted,
        isRead: readIds.has(id),
        actionLabel: "View Application",
        actionHref: "/admin/applications",
        badgeText: "Payment Pending",
      });
    }

    const paidPayment = app.payments?.find(
      (p) => p.status?.toLowerCase() === "paid" || p.status?.toLowerCase() === "completed"
    );
    const expiresAt = view.certificate?.payments?.expires_at || paidPayment?.expires_at;
    if (expiresAt) {
      const expMs = new Date(expiresAt).getTime();
      if (!Number.isNaN(expMs) && expMs - now <= thirtyDays) {
        const isExpired = expMs < now;
        const id = `expiry-${app.id}`;
        items.push({
          id,
          category: "member_expiry",
          title: isExpired
            ? `Membership Expired: ${view.name}`
            : `Membership Expiring Soon: ${view.name}`,
          description: isExpired
            ? `Certificate expired on ${formatShortDate(expiresAt)}. Renewal required.`
            : `Certificate expires on ${formatShortDate(expiresAt)}.`,
          timestamp: formatShortDate(expiresAt),
          isRead: readIds.has(id),
          actionLabel: "Open Directory",
          actionHref: "/admin/members",
          badgeText: isExpired ? "Expired" : "Expiring Soon",
        });
      }
    }
  }

  if (events.length === 0) {
    const id = "sys-no-events";
    items.push({
      id,
      category: "system",
      title: "No Upcoming Events Published",
      description: "Create an event in the Events section to publish it to the public portal.",
      timestamp: "System",
      isRead: readIds.has(id),
      actionLabel: "Create Event",
      actionHref: "/admin/events/create",
      badgeText: "System",
    });
  }

  return items;
}
