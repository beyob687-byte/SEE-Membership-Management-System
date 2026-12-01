"use client";

import type { MemberProfileBundle, ProfileTabId } from "@/types/profile";
import { formatEtb } from "@/lib/profile";
import QrCodePreview from "./QrCodePreview";
import StatusBadge from "./StatusBadge";

interface ProfileOverviewTabProps {
  profile: MemberProfileBundle;
  onNavigateTab: (tab: ProfileTabId) => void;
  onOpenPayModal: () => void;
  onOpenEventRequestModal: () => void;
  onOpenVerifyPreview: () => void;
}

export default function ProfileOverviewTab({
  profile,
  onNavigateTab,
  onOpenPayModal,
  onOpenEventRequestModal,
  onOpenVerifyPreview,
}: ProfileOverviewTabProps) {
  const recentNotifications = profile.notifications.slice(0, 2);

  return (
    <div className="benefit-panel-enter space-y-6">
      {/* 3 KPI Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs flex flex-col justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Membership Category
            </span>
            <h2 className="mt-2 text-base font-extrabold text-slate-900">
              {profile.tier.categoryTitle}
            </h2>
            <p className="text-xs font-semibold text-[#007a6e] mt-0.5">
              {profile.tier.subcategoryTitle} · {formatEtb(profile.tier.annualFeeEtb)}/yr
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab("membership")}
            className="mt-4 text-left text-xs font-semibold text-slate-600 hover:text-[#007a6e] cursor-pointer"
          >
            View tier details →
          </button>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs flex flex-col justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Certificate &amp; Expiry
            </span>
            <p className="mt-2 text-base font-extrabold text-slate-900 font-mono tabular-nums">
              {profile.certificate.isActive
                ? profile.certificate.certificateId
                : "Pending ID"}
            </p>
            <p className="text-xs text-slate-500 mt-0.5">
              Expires:{" "}
              <strong className="text-slate-800">
                {profile.certificate.expiresDate}
              </strong>
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab("membership")}
            className="mt-4 text-left text-xs font-semibold text-[#007a6e] hover:underline cursor-pointer"
          >
            {profile.certificate.isActive
              ? "View QR certificate →"
              : "Track verification →"}
          </button>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs flex flex-col justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Upcoming Payment Deadline
            </span>
            <p className="mt-2 text-base font-extrabold text-slate-900">
              {profile.tier.nextPaymentDeadline}
            </p>
            <p className="text-xs text-slate-500 mt-0.5">
              Annual renewal: {formatEtb(profile.tier.annualFeeEtb)}
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenPayModal}
            className="mt-4 text-left text-xs font-semibold text-[#007a6e] hover:underline cursor-pointer"
          >
            Pay / Renew now →
          </button>
        </div>
      </div>

      {/* Two-Column Focus: Digital Credential + Recent Updates */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 border-t-4 border-t-[#007a6e] p-6 shadow-xs flex flex-col justify-between">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#f0f8f7] text-[#007a6e]">
                  Official SEE Credential
                </span>
                <StatusBadge
                  variant={profile.certificate.isActive ? "verified" : "pending_review"}
                />
              </div>
              <h3 className="text-lg font-extrabold text-slate-900 mt-3">
                {profile.organization.organizationName}
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                {profile.tier.subcategoryTitle} · {profile.location}
              </p>
            </div>

            <QrCodePreview size="sm" dimmed={!profile.certificate.isActive} />
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-mono text-slate-500">
              Valid through:{" "}
              <strong className="text-slate-800">
                {profile.certificate.expiresDate}
              </strong>
            </span>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={onOpenVerifyPreview}
                className="btn-outline text-xs px-3 py-1.5 rounded-lg cursor-pointer"
              >
                Preview Public Check
              </button>
              <button
                type="button"
                onClick={() => onNavigateTab("membership")}
                className="btn-primary text-xs px-3.5 py-1.5 rounded-lg cursor-pointer"
              >
                Open Certificate
              </button>
            </div>
          </div>
        </div>

        {/* Recent Updates & Quick Action */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-slate-900">Recent Updates</h3>
              <button
                type="button"
                onClick={() => onNavigateTab("notifications")}
                className="text-xs font-semibold text-[#007a6e] hover:underline cursor-pointer"
              >
                View all
              </button>
            </div>

            <div className="mt-3 space-y-2.5">
              {recentNotifications.map((notif) => (
                <div
                  key={notif.id}
                  className="p-3 rounded-xl border border-slate-100 bg-slate-50/70"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-[#007a6e]">
                      {notif.category}
                    </span>
                    <span className="text-[11px] text-slate-400">
                      {notif.timestamp}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-slate-800 mt-1">
                    {notif.title}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenEventRequestModal}
            className="btn-outline mt-4 w-full py-2 text-xs rounded-xl cursor-pointer"
          >
            + Submit Event Creation Request
          </button>
        </div>
      </div>
    </div>
  );
}
