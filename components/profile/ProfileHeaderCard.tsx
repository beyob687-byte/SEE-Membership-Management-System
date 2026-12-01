"use client";

import type { MemberProfileBundle } from "@/types/profile";
import { formatEtb } from "@/lib/profile";
import StatusBadge from "./StatusBadge";

interface ProfileHeaderCardProps {
  profile: MemberProfileBundle;
  onPayClick: () => void;
  onRequestEventClick: () => void;
}

export default function ProfileHeaderCard({
  profile,
  onPayClick,
  onRequestEventClick,
}: ProfileHeaderCardProps) {
  const showExpiringBanner = profile.status === "expiring";
  const showPendingBanner = profile.status === "pending";

  return (
    <div className="space-y-4">
      {/* Member Identity Banner */}
      <section
        aria-label="Member summary"
        className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-xs flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5"
      >
        <div className="flex items-start sm:items-center gap-4">
          <div
            aria-hidden="true"
            className="w-14 h-14 rounded-2xl bg-[#16324f] text-white font-extrabold text-lg flex items-center justify-center shrink-0 shadow-xs"
          >
            {profile.initials}
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight truncate">
                {profile.displayName}
              </h1>
              <StatusBadge variant={profile.status} />
            </div>

            <p className="mt-1 text-xs sm:text-sm text-slate-500 flex flex-wrap items-center gap-x-2 gap-y-1">
              <span>
                Member ID:{" "}
                <strong className="font-mono font-semibold text-slate-800 tabular-nums">
                  {profile.certificate.isActive ? profile.memberId : "Pending"}
                </strong>
              </span>
              <span aria-hidden="true">·</span>
              <span>{profile.tier.subcategoryTitle}</span>
              <span aria-hidden="true">·</span>
              <span>{profile.location}</span>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onRequestEventClick}
            className="btn-outline text-xs sm:text-sm px-4 py-2.5 rounded-[10px] cursor-pointer"
          >
            + Request Event
          </button>
          <button
            type="button"
            onClick={onPayClick}
            className="btn-primary text-xs sm:text-sm px-4 sm:px-5 py-2.5 rounded-[10px] shadow-sm cursor-pointer"
          >
            Pay Annual Fee
          </button>
        </div>
      </section>

      {/* Contextual Alert Strip (only shown when renewal is due or verification pending) */}
      {showExpiringBanner && (
        <div
          role="status"
          className="rounded-2xl border border-amber-200 bg-amber-50/90 p-4 sm:px-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-amber-950"
        >
          <div>
            <p className="text-sm font-bold">
              Annual membership renewal due in {profile.tier.daysUntilRenewal} days (
              {profile.tier.nextPaymentDeadline})
            </p>
            <p className="text-xs text-amber-900/85 mt-0.5">
              Complete your {formatEtb(profile.tier.annualFeeEtb)} renewal payment to keep
              certificate{" "}
              <span className="font-mono font-semibold">{profile.certificate.certificateId}</span>{" "}
              active without interruption.
            </p>
          </div>
          <button
            type="button"
            onClick={onPayClick}
            className="btn-primary text-xs px-4 py-2.5 rounded-[10px] shrink-0 cursor-pointer"
          >
            Renew Now ({formatEtb(profile.tier.annualFeeEtb)})
          </button>
        </div>
      )}

      {showPendingBanner && (
        <div
          role="status"
          className="rounded-2xl border border-sky-200 bg-sky-50/90 p-4 sm:px-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-sky-950"
        >
          <div>
            <p className="text-sm font-bold">
              Membership verification in progress
            </p>
            <p className="text-xs text-sky-900/85 mt-0.5">
              Your digital certificate will unlock automatically once Secretariat review
              and annual payment are confirmed.
            </p>
          </div>
          <button
            type="button"
            onClick={onPayClick}
            className="btn-primary text-xs px-4 py-2.5 rounded-[10px] shrink-0 cursor-pointer"
          >
            Complete Annual Payment
          </button>
        </div>
      )}
    </div>
  );
}
