import type { AuthUser } from "@/lib/auth";
import type { BackendMembershipType } from "@/lib/membership";

// Legacy / shared badge & tab types (kept for compatibility with out-of-scope mock files)
export type MembershipHealthStatus = "active" | "expiring" | "pending";

export type ApplicationStatus = "pending" | "approved" | "rejected";

export type CertificateValidityStatus = "valid" | "expired" | "revoked";

export type PaymentStatus = "paid" | "completed" | "pending" | "failed" | "refunded";

export type EventRequestStatus = "under_review" | "approved" | "changes_requested";

export type ParticipationStatus = "upcoming" | "attended";

export type DocumentVerificationStatus =
  | "verified"
  | "pending_review"
  | "reupload_needed";

export type ProfileTabId =
  | "overview"
  | "membership"
  | "payments"
  | "events"
  | "profile"
  | "notifications";

export interface MemberContactInfo {
  fullName: string;
  email: string;
  phone: string;
  nationalId: string;
}

export interface MemberOrganizationInfo {
  organizationName: string;
  legalStatus: string;
  sector: string;
  yearEstablished: string;
  address: string;
  website: string;
}

export interface MemberCertificateInfo {
  certificateId: string;
  issuedDate: string;
  expiresDate: string;
  isActive: boolean;
  verifyPath: string;
}

export interface MembershipTierSummary {
  categoryId: string;
  categoryTitle: string;
  subcategoryId: string;
  subcategoryTitle: string;
  annualFeeEtb: number;
  billingCycleLabel: string;
  nextPaymentDeadline: string;
  daysUntilRenewal: number;
  benefits: string[];
  volunteerHoursLogged?: number;
  volunteerHoursTarget?: number;
}

export interface MembershipLifecycleStep {
  number: string;
  title: string;
  subtitle: string;
  completed: boolean;
}

export interface PaymentRecord {
  id: string;
  invoiceNumber: string;
  description: string;
  method: string;
  date: string;
  amountEtb: number;
  status: PaymentStatus;
}

export interface EventRequestItem {
  id: string;
  eventName: string;
  proposedDate: string;
  organizationName: string;
  description: string;
  registrationUrl: string;
  status: EventRequestStatus;
  submittedAt: string;
  adminNote?: string;
}

export interface EventParticipationItem {
  id: string;
  eventName: string;
  date: string;
  organizationName: string;
  role: string;
  status: ParticipationStatus;
  eventHref?: string;
}

export interface MemberDocumentItem {
  id: string;
  label: string;
  fileName: string;
  status: DocumentVerificationStatus;
  uploadedAt: string;
}

export interface MemberNotificationItem {
  id: string;
  category: "Membership" | "Payment" | "Event Request" | "Certificate";
  title: string;
  description: string;
  timestamp: string;
  unread: boolean;
}

export interface MemberProfileBundle {
  memberId: string;
  displayName: string;
  initials: string;
  location: string;
  status: MembershipHealthStatus;
  tier: MembershipTierSummary;
  certificate: MemberCertificateInfo;
  lifecycleSteps: MembershipLifecycleStep[];
  contact: MemberContactInfo;
  organization: MemberOrganizationInfo;
  documents: MemberDocumentItem[];
  payments: PaymentRecord[];
  eventRequests: EventRequestItem[];
  eventParticipation: EventParticipationItem[];
  notifications: MemberNotificationItem[];
}

// ============================================================
// Live Backend API Types (Express + Prisma)
// ============================================================

export interface BackendDocument {
  id: string;
  application_id?: string;
  document_type?: string | null;
  doc_type?: string | null;
  field_name?: string | null;
  file_name?: string | null;
  original_name?: string | null;
  storage_path: string;
  mime_type?: string | null;
  file_size?: number | string | null;
  uploaded_at?: string | null;
  created_at?: string | null;
}

export interface BackendCertificate {
  id: string;
  certificate_number?: string | null;
  cert_number?: string | null;
  verification_code: string;
  status?: string | null;
  issued_at?: string | null;
  issued_on?: string | null;
  expires_at?: string | null;
  valid_until?: string | null;
  revoked_at?: string | null;
  created_at?: string | null;
  payments?: {
    id?: string;
    amount?: string | number;
    currency?: string;
    status?: string;
    paid_at?: string | null;
    expires_at?: string | null;
  } | null;
  applications?: {
    id?: string;
    full_name?: string;
    status?: string;
    details?: Record<string, unknown> | null;
    membership_types?: BackendMembershipType | null;
  } | null;
  membership_types?: BackendMembershipType | null;
}

export interface BackendPayment {
  id: string;
  application_id?: string;
  amount: string | number;
  currency?: string | null;
  status: string;
  method?: string | null;
  payment_method?: string | null;
  reference?: string | null;
  tx_ref?: string | null;
  paid_at?: string | null;
  expires_at?: string | null;
  created_at?: string | null;
  updated_at?: string | null;
  applications?: {
    id?: string;
    full_name?: string;
    status?: string;
    membership_types?: BackendMembershipType | null;
  } | null;
  certificates?: BackendCertificate | BackendCertificate[] | null;
}

export interface BackendApplication {
  id: string;
  user_id?: string;
  membership_type_id?: string;
  status: ApplicationStatus | string;
  rejection_reason?: string | null;
  full_name: string;
  email: string;
  phone?: string | null;
  national_id?: string | null;
  referral_source?: string | null;
  membership_reasons?: string[] | string | null;
  details?: Record<string, unknown> | string | null;
  created_at?: string | null;
  updated_at?: string | null;
  membership_types?: BackendMembershipType | null;
  documents?: BackendDocument[];
  payments?: BackendPayment[];
}

export interface MemberDashboardData {
  user: AuthUser;
  applications: BackendApplication[];
  payments: BackendPayment[];
  certificates: BackendCertificate[];
}
