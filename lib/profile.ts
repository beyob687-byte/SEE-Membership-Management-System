import type {
  EventRequestItem,
  MemberContactInfo,
  MemberOrganizationInfo,
  PaymentRecord,
} from "@/types/profile";

/**
 * Formats an integer ETB amount cleanly (e.g. 6000 -> "ETB 6,000").
 */
export function formatEtb(amount: number): string {
  return `ETB ${amount.toLocaleString("en-US")}`;
}

/**
 * Formats YYYY-MM-DD strings safely in UTC without local timezone shifting.
 */
export function formatProfileDate(dateValue: string): string {
  if (!dateValue) return "";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateValue.trim())) {
    return dateValue;
  }
  const [year, month, day] = dateValue.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  if (Number.isNaN(date.getTime())) return dateValue;

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

/**
 * Client-side mock helper for annual membership payment submission.
 */
export async function submitMockAnnualPayment(params: {
  amountEtb: number;
  method: string;
  yearLabel: string;
}): Promise<PaymentRecord> {
  await new Promise((resolve) => setTimeout(resolve, 600));
  const suffix = Math.floor(100 + Math.random() * 900);
  return {
    id: `pay-${Date.now()}`,
    invoiceNumber: `INV-2027-${suffix}`,
    description: `${params.yearLabel} Annual Membership Renewal`,
    method: params.method,
    date: new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }).format(new Date()),
    amountEtb: params.amountEtb,
    status: "paid",
  };
}

/** Client-side mock helper for submitting an admin event approval request. */
export async function submitMockEventRequest(input: {
  eventName: string;
  proposedDate: string;
  organizationName: string;
  description: string;
  registrationUrl: string;
}): Promise<EventRequestItem> {
  await new Promise((resolve) => setTimeout(resolve, 500));
  const suffix = Math.floor(105 + Math.random() * 890);
  return {
    id: `REQ-${suffix}`,
    eventName: input.eventName.trim(),
    proposedDate: input.proposedDate,
    organizationName: input.organizationName.trim(),
    description: input.description.trim(),
    registrationUrl: input.registrationUrl.trim(),
    status: "under_review",
    submittedAt: "Just now",
    adminNote: "Awaiting SEE administrator review.",
  };
}

/** Client-side mock helper for saving contact or organization details. */
export async function saveMockProfileDetails(payload: {
  contact?: MemberContactInfo;
  organization?: MemberOrganizationInfo;
}): Promise<typeof payload> {
  await new Promise((resolve) => setTimeout(resolve, 400));
  return payload;
}
