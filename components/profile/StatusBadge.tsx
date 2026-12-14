import type {
  ApplicationStatus,
  CertificateValidityStatus,
  DocumentVerificationStatus,
  EventRequestStatus,
  MembershipHealthStatus,
  ParticipationStatus,
  PaymentStatus,
} from "@/types/profile";

export type BadgeVariant =
  | MembershipHealthStatus
  | ApplicationStatus
  | CertificateValidityStatus
  | PaymentStatus
  | EventRequestStatus
  | ParticipationStatus
  | DocumentVerificationStatus
  | "none";

interface BadgeConfig {
  label: string;
  classes: string;
  dotClass?: string;
}

const BADGE_MAP: Record<BadgeVariant, BadgeConfig> = {
  active: {
    label: "Active Member · Verified",
    classes: "bg-[#f0f8f7] text-[#007a6e] border-[#007a6e]/25",
    dotClass: "bg-[#007a6e]",
  },
  valid: {
    label: "Valid Certificate",
    classes: "bg-[#f0f8f7] text-[#007a6e] border-[#007a6e]/25",
    dotClass: "bg-[#007a6e]",
  },
  expiring: {
    label: "Renewal Due Soon",
    classes: "bg-amber-50 text-amber-800 border-amber-200",
    dotClass: "bg-amber-500",
  },
  expired: {
    label: "Expired",
    classes: "bg-amber-50 text-amber-800 border-amber-200",
    dotClass: "bg-amber-500",
  },
  pending: {
    label: "Pending",
    classes: "bg-sky-50 text-sky-800 border-sky-200",
    dotClass: "bg-sky-500",
  },
  rejected: {
    label: "Rejected",
    classes: "bg-rose-50 text-rose-700 border-rose-200",
    dotClass: "bg-rose-500",
  },
  revoked: {
    label: "Revoked",
    classes: "bg-rose-50 text-rose-700 border-rose-200",
    dotClass: "bg-rose-500",
  },
  paid: {
    label: "Paid",
    classes: "bg-[#f0f8f7] text-[#007a6e] border-[#007a6e]/20",
  },
  completed: {
    label: "Paid",
    classes: "bg-[#f0f8f7] text-[#007a6e] border-[#007a6e]/20",
  },
  failed: {
    label: "Failed",
    classes: "bg-rose-50 text-rose-700 border-rose-200",
  },
  refunded: {
    label: "Refunded",
    classes: "bg-slate-100 text-slate-700 border-slate-200",
  },
  under_review: {
    label: "Under Review",
    classes: "bg-amber-50 text-amber-800 border-amber-200",
  },
  approved: {
    label: "Approved",
    classes: "bg-[#f0f8f7] text-[#007a6e] border-[#007a6e]/25",
    dotClass: "bg-[#007a6e]",
  },
  changes_requested: {
    label: "Changes Requested",
    classes: "bg-rose-50 text-rose-800 border-rose-200",
  },
  upcoming: {
    label: "Upcoming",
    classes: "bg-sky-50 text-sky-700 border-sky-200",
  },
  attended: {
    label: "Attended",
    classes: "bg-slate-100 text-slate-700 border-slate-200",
  },
  verified: {
    label: "Verified",
    classes: "bg-[#f0f8f7] text-[#007a6e] border-[#007a6e]/25",
    dotClass: "bg-[#007a6e]",
  },
  pending_review: {
    label: "Pending Review",
    classes: "bg-amber-50 text-amber-800 border-amber-200",
  },
  reupload_needed: {
    label: "Re-upload Needed",
    classes: "bg-rose-50 text-rose-800 border-rose-200",
  },
  none: {
    label: "No Application",
    classes: "bg-slate-100 text-slate-600 border-slate-200",
  },
};

interface StatusBadgeProps {
  variant: string;
  labelOverride?: string;
}

/**
 * Shared semantic status pill used across all profile workspace sections.
 */
export default function StatusBadge({
  variant,
  labelOverride,
}: StatusBadgeProps) {
  const normalized = variant.toLowerCase() as BadgeVariant;
  const config = BADGE_MAP[normalized] ?? {
    label: variant,
    classes: "bg-slate-100 text-slate-700 border-slate-200",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold border whitespace-nowrap ${config.classes}`}
    >
      {config.dotClass && (
        <span
          className={`w-1.5 h-1.5 rounded-full ${config.dotClass}`}
          aria-hidden="true"
        />
      )}
      <span>{labelOverride ?? config.label}</span>
    </span>
  );
}
