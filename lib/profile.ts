import { apiFetch } from "./api";
import { fetchCurrentUser, type AuthUser } from "./auth";
import type {
  BackendApplication,
  BackendCertificate,
  BackendPayment,
  MemberDashboardData,
  MemberNotificationItem,
} from "@/types/profile";

/**
 * Formats an integer or numeric string ETB amount cleanly (e.g. 6000 -> "ETB 6,000").
 */
export function formatEtb(amount: number | string | null | undefined, currency = "ETB"): string {
  const numeric = typeof amount === "string" ? Number(amount) : amount;
  if (numeric === null || numeric === undefined || Number.isNaN(numeric)) {
    return `${currency} 0`;
  }
  return `${currency || "ETB"} ${numeric.toLocaleString("en-US")}`;
}

/**
 * Formats ISO timestamps or YYYY-MM-DD strings safely in UTC without timezone day-shifting.
 */
export function formatProfileDate(dateValue?: string | null): string {
  if (!dateValue) return "—";
  const trimmed = dateValue.trim();
  if (!trimmed) return "—";

  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
    const [year, month, day] = trimmed.split("-").map(Number);
    const date = new Date(Date.UTC(year, month - 1, day));
    if (Number.isNaN(date.getTime())) return trimmed;
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC",
    }).format(date);
  }

  const parsed = new Date(trimmed);
  if (Number.isNaN(parsed.getTime())) return trimmed;

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(parsed);
}

export function getInitials(name?: string | null): string {
  if (!name) return "SE";
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "SE";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function parseApplicationDetails(
  details: BackendApplication["details"]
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
  return typeof details === "object" && !Array.isArray(details) ? details : {};
}

export function parseMembershipReasons(
  reasons: BackendApplication["membership_reasons"]
): string[] {
  if (!reasons) return [];
  if (Array.isArray(reasons)) return reasons.map(String).filter(Boolean);
  if (typeof reasons === "string") {
    try {
      const parsed = JSON.parse(reasons);
      return Array.isArray(parsed) ? parsed.map(String).filter(Boolean) : [reasons];
    } catch {
      return reasons.trim() ? [reasons.trim()] : [];
    }
  }
  return [];
}

/**
 * Converts camelCase or snake_case keys into human-readable labels for display.
 */
export function formatDetailLabel(key: string): string {
  const customLabels: Record<string, string> = {
    companyName: "Company / Enterprise Name",
    yearEstablished: "Year Established",
    legalStatus: "Legal Status",
    sector: "Sector",
    address: "Physical Address",
    contactPersonName: "Contact Person",
    contactPersonPosition: "Contact Position",
    websiteOrSocialLinks: "Website / Social Links",
    socialEnvironmentalProblem: "Social / Environmental Problem Addressed",
    targetBeneficiaries: "Target Beneficiaries",
    profitReinvestment: "Profit Reinvestment Commitment",
    socialEnterpriseCharacteristics: "Social Enterprise Characteristics",
    institutionName: "Institution Name",
    departmentOrField: "Department / Field of Study",
    graduationYear: "Expected Graduation Year",
    studentId: "Student ID",
    projectName: "Project Name",
    projectDescription: "Project Description",
    volunteerTrack: "Volunteer Track",
    preferredVolunteerServices: "Preferred Volunteer Services",
    volunteerHours: "Volunteer Hours",
    profession: "Profession",
    organization: "Organization",
    jobTitle: "Job Title",
    areaOfExpertise: "Area of Expertise",
    experienceYears: "Years of Experience",
    skills: "Skills",
    supportInterests: "Support Interests",
    institutionType: "Institution Type",
    registrationType: "Registration Type",
    website: "Website",
    thematicFocusAreas: "Thematic Focus Areas",
    collaborationAreas: "Collaboration Areas",
    beneficiaryGroups: "Beneficiary Groups",
    supportPrograms: "Support Programs",
    organizationName: "Organization Name",
    foundingStatus: "Founding Status",
    yearJoinedInceptionTeam: "Year Joined Inception Team",
    executivePositionOrBoardRole: "Executive / Board Role",
    historicalGovernanceRole: "Historical Governance Role",
    strategicTrackRecord: "Strategic Track Record",
    nomineeName: "Nominee Name",
    recognitionReason: "Reason for Recognition",
    contributionToSEE: "Contribution to SEE",
    commercial_registration: "Commercial Registration",
    tin_document: "TIN Document",
    student_id_document: "Student ID Document",
    enrollment_proof: "Enrollment Proof",
    registration_document: "Registration Document",
  };

  if (customLabels[key]) return customLabels[key];

  return key
    .replace(/_/g, " ")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

export function formatDetailValue(value: unknown): string {
  if (value === null || value === undefined || value === "") return "—";
  if (typeof value === "boolean") return value ? "Yes" : "No";
  if (Array.isArray(value)) {
    const clean = value.map(String).filter(Boolean);
    return clean.length > 0 ? clean.join(", ") : "—";
  }
  if (typeof value === "object") {
    return JSON.stringify(value);
  }
  return String(value);
}

export function getCertificateNumber(cert?: BackendCertificate | null): string {
  if (!cert) return "";
  return cert.certificate_number || cert.cert_number || "";
}

export function getCertificateExpiry(cert?: BackendCertificate | null): string | null {
  if (!cert) return null;
  return cert.expires_at || cert.valid_until || cert.payments?.expires_at || null;
}

export function getCertificateIssuedAt(cert?: BackendCertificate | null): string | null {
  if (!cert) return null;
  return cert.issued_at || cert.issued_on || cert.created_at || null;
}

export function getCertificateStatus(
  cert?: BackendCertificate | null
): "valid" | "expired" | "revoked" {
  if (!cert) return "expired";
  const raw = (cert.status || "").toLowerCase();
  if (raw === "revoked" || cert.revoked_at) return "revoked";
  if (raw === "expired") return "expired";

  const expiry = getCertificateExpiry(cert);
  if (expiry) {
    const expiryDate = new Date(expiry);
    if (!Number.isNaN(expiryDate.getTime()) && expiryDate.getTime() < Date.now()) {
      return "expired";
    }
  }
  return "valid";
}

function pickFirstNonEmptyString(values: unknown[]): string {
  for (const value of values) {
    if (typeof value === "string" && value.trim()) {
      return value.trim();
    }
  }
  return "";
}

export function getCertificateHolderName(
  cert?: BackendCertificate | null,
  fallbackApp?: BackendApplication | null,
  fallbackUser?: AuthUser | null
): string {
  const certDetails = parseApplicationDetails(cert?.applications?.details);
  const appDetails = parseApplicationDetails(fallbackApp?.details);

  const resolved = pickFirstNonEmptyString([
    certDetails.companyName,
    certDetails.organizationName,
    certDetails.institutionName,
    certDetails.nomineeName,
    appDetails.companyName,
    appDetails.organizationName,
    appDetails.institutionName,
    appDetails.nomineeName,
    cert?.applications?.full_name,
    fallbackApp?.full_name,
    fallbackUser?.full_name,
  ]);

  return resolved || "SEE Member";
}

export function getCertificateTitle(
  cert?: BackendCertificate | null,
  fallbackApp?: BackendApplication | null
): string {
  return (
    pickFirstNonEmptyString([
      cert?.membership_types?.title,
      cert?.applications?.membership_types?.title,
      fallbackApp?.membership_types?.title,
    ]) || "SEE Member"
  );
}

export function getCertificateVerifyUrl(
  cert?: BackendCertificate | null
): string | null {
  const code = cert?.verification_code?.trim();
  if (!code) return null;

  const path = `/?verify=${encodeURIComponent(code)}`;
  if (typeof window !== "undefined" && window.location?.origin) {
    return `${window.location.origin}${path}`;
  }
  return path;
}

export function getPaymentCertificates(
  payment?: BackendPayment | null
): BackendCertificate[] {
  if (!payment?.certificates) return [];
  return Array.isArray(payment.certificates)
    ? payment.certificates.filter(Boolean)
    : [payment.certificates];
}

export interface ChapaInitializeResponse {
  checkout_url: string;
  tx_ref: string;
  chapa_reference?: string;
}

export async function initializeChapaPayment(
  paymentId: string,
  returnUrl?: string
): Promise<ChapaInitializeResponse> {
  return apiFetch<ChapaInitializeResponse>(
    `/payments/${encodeURIComponent(paymentId)}/chapa/initialize`,
    {
      method: "POST",
      body: returnUrl ? { return_url: returnUrl } : {},
    }
  );
}

export async function verifyChapaPayment(
  txRef: string
): Promise<BackendPayment> {
  const data = await apiFetch<
    | BackendPayment
    | {
        payment?: BackendPayment;
        certificate?: BackendCertificate | null;
        certificates?: BackendCertificate | BackendCertificate[] | null;
      }
  >(`/payments/chapa/verify/${encodeURIComponent(txRef.trim())}`, {
    method: "GET",
  });

  if (data && typeof data === "object" && "payment" in data && data.payment) {
    const payment: BackendPayment = { ...data.payment };
    if (!payment.certificates) {
      if (data.certificates) {
        payment.certificates = data.certificates;
      } else if (data.certificate) {
        payment.certificates = data.certificate;
      }
    }
    return payment;
  }

  return data as BackendPayment;
}

function normalizeList<T>(data: unknown, key: string): T[] {
  if (Array.isArray(data)) return data as T[];
  if (data && typeof data === "object" && key in data) {
    const nested = (data as Record<string, unknown>)[key];
    if (Array.isArray(nested)) return nested as T[];
  }
  return [];
}

export async function fetchMyApplications(): Promise<BackendApplication[]> {
  const data = await apiFetch<unknown>("/applications/me", { method: "GET" });
  return normalizeList<BackendApplication>(data, "applications");
}

export async function deleteMyApplication(applicationId: string): Promise<void> {
  await apiFetch<unknown>(`/applications/${encodeURIComponent(applicationId)}`, {
    method: "DELETE",
  });
}

export async function fetchMyPayments(): Promise<BackendPayment[]> {
  const data = await apiFetch<unknown>("/payments/me", { method: "GET" });
  return normalizeList<BackendPayment>(data, "payments");
}

export async function fetchMyCertificates(): Promise<BackendCertificate[]> {
  const data = await apiFetch<unknown>("/certificates/me", { method: "GET" });
  return normalizeList<BackendCertificate>(data, "certificates");
}

/**
 * Fetches all live member dashboard resources in parallel.
 */
export async function fetchMemberDashboardData(): Promise<MemberDashboardData> {
  const [user, applications, payments, certificates] = await Promise.all([
    fetchCurrentUser(),
    fetchMyApplications(),
    fetchMyPayments(),
    fetchMyCertificates(),
  ]);

  return {
    user,
    applications,
    payments,
    certificates,
  };
}

/**
 * Builds contextual notifications from the member's real backend records.
 */
export function deriveMemberNotifications(
  data: MemberDashboardData
): MemberNotificationItem[] {
  const items: MemberNotificationItem[] = [];

  const latestApp = data.applications[0];
  if (latestApp) {
    const status = (latestApp.status || "").toLowerCase();
    const tierTitle = latestApp.membership_types?.title || "SEE Membership";
    if (status === "pending") {
      items.push({
        id: `app-pending-${latestApp.id}`,
        category: "Membership",
        title: `${tierTitle} application is pending review`,
        description:
          "Our Secretariat is reviewing your submitted application and supporting documents.",
        timestamp: formatProfileDate(latestApp.created_at),
        unread: true,
      });
    } else if (status === "approved") {
      items.push({
        id: `app-approved-${latestApp.id}`,
        category: "Membership",
        title: `${tierTitle} application approved`,
        description:
          "Your membership application has been approved by Social Enterprise Ethiopia.",
        timestamp: formatProfileDate(latestApp.updated_at || latestApp.created_at),
        unread: false,
      });
    } else if (status === "rejected") {
      items.push({
        id: `app-rejected-${latestApp.id}`,
        category: "Membership",
        title: `${tierTitle} application requires attention`,
        description:
          latestApp.rejection_reason ||
          "Your application was not approved. Please review and submit a new application.",
        timestamp: formatProfileDate(latestApp.updated_at || latestApp.created_at),
        unread: true,
      });
    }
  }

  for (const payment of data.payments) {
    const status = (payment.status || "").toLowerCase();
    if (status === "pending") {
      items.push({
        id: `pay-pending-${payment.id}`,
        category: "Payment",
        title: `Pending payment of ${formatEtb(payment.amount, payment.currency || "ETB")}`,
        description:
          "Online Chapa checkout will be available shortly to complete this membership payment.",
        timestamp: formatProfileDate(payment.created_at),
        unread: true,
      });
    }
  }

  for (const cert of data.certificates) {
    const certNumber = getCertificateNumber(cert);
    const certStatus = getCertificateStatus(cert);
    items.push({
      id: `cert-${cert.id}`,
      category: "Certificate",
      title:
        certStatus === "valid"
          ? `Certificate ${certNumber || "issued"} is active`
          : `Certificate ${certNumber || ""} is ${certStatus}`,
      description:
        certStatus === "valid"
          ? `Valid until ${formatProfileDate(getCertificateExpiry(cert))}. Share or verify it publicly using your QR code.`
          : "Check your membership and payment tab for renewal details.",
      timestamp: formatProfileDate(getCertificateIssuedAt(cert)),
      unread: certStatus !== "valid",
    });
  }

  return items;
}
