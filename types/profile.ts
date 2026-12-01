export type MembershipHealthStatus = "active" | "expiring" | "pending";

export type PaymentStatus = "paid" | "pending" | "failed";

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

/**
 * Top-level bundle representing a signed-in member's profile workspace.
 * Designed as a single typed contract so mock data can be swapped for
 * user-scoped Supabase queries without changing UI components.
 */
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
