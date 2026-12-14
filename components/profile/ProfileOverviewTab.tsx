"use client";

import Link from "next/link";
import type {
  MemberDashboardData,
  MemberNotificationItem,
  ProfileTabId,
} from "@/types/profile";
import {
  formatEtb,
  formatProfileDate,
  getCertificateExpiry,
  getCertificateNumber,
  getCertificateStatus,
  parseApplicationDetails,
} from "@/lib/profile";
import { ROUTES } from "@/lib/routes";
import QrCodePreview from "./QrCodePreview";
import StatusBadge from "./StatusBadge";

interface ProfileOverviewTabProps {
  data: MemberDashboardData;
  notifications: MemberNotificationItem[];
  onNavigateTab: (tab: ProfileTabId) => void;
}

export default function ProfileOverviewTab({
  data,
  notifications,
  onNavigateTab,
}: ProfileOverviewTabProps) {
  const latestApp = data.applications[0] ?? null;
  const activeCert = data.certificates[0] ?? null;
  const latestPayment = data.payments[0] ?? null;
  const recentNotifications = notifications.slice(0, 3);

  const tier = latestApp?.membership_types;
  const details = latestApp ? parseApplicationDetails(latestApp.details) : {};
  const orgOrHolderName =
    (typeof details.companyName === "string" && details.companyName) ||
    (typeof details.institutionName === "string" && details.institutionName) ||
    (typeof details.organizationName === "string" && details.organizationName) ||
    latestApp?.full_name ||
    data.user.full_name;

  const certNumber = getCertificateNumber(activeCert);
  const certExpiry = getCertificateExpiry(activeCert);
  const certStatus = activeCert ? getCertificateStatus(activeCert) : null;
  const verifyUrl =
    activeCert?.verification_code && typeof window !== "undefined"
      ? `${window.location.origin}/?verify=${encodeURIComponent(activeCert.verification_code)}`
      : activeCert?.verification_code
        ? `/?verify=${encodeURIComponent(activeCert.verification_code)}`
        : null;

  return (
    <div className="benefit-panel-enter space-y-6">
      {/* 3 KPI Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Card 1: Membership Tier & Application Status */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs flex flex-col justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Membership Tier
            </span>
            <h2 className="mt-2 text-base font-extrabold text-slate-900">
              {tier?.title || "Not Applied Yet"}
            </h2>
            <p className="text-xs font-semibold text-[#007a6e] mt-1">
              {tier
                ? `${formatEtb(tier.annual_fee, tier.currency || "ETB")}/yr`
                : "Select a tier to get started"}
            </p>
            {latestApp && (
              <div className="mt-2">
                <StatusBadge variant={latestApp.status || "pending"} />
              </div>
            )}
          </div>
          {latestApp ? (
            <button
              type="button"
              onClick={() => onNavigateTab("membership")}
              className="mt-4 text-left text-xs font-semibold text-slate-600 hover:text-[#007a6e] cursor-pointer"
            >
              View application details →
            </button>
          ) : (
            <Link
              href={ROUTES.MEMBERSHIP}
              className="mt-4 inline-block text-xs font-semibold text-[#007a6e] hover:underline"
            >
              Explore membership tiers →
            </Link>
          )}
        </div>

        {/* Card 2: Certificate & Validity */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs flex flex-col justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Certificate &amp; Validity
            </span>
            <p className="mt-2 text-base font-extrabold text-slate-900 font-mono tabular-nums">
              {certNumber || "Not Issued Yet"}
            </p>
            <p className="text-xs text-slate-500 mt-1">
              {certExpiry ? (
                <>
                  Valid until:{" "}
                  <strong className="text-slate-800">
                    {formatProfileDate(certExpiry)}
                  </strong>
                </>
              ) : (
                "Issued after approval & fee payment"
              )}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab("membership")}
            className="mt-4 text-left text-xs font-semibold text-[#007a6e] hover:underline cursor-pointer"
          >
            {activeCert ? "View QR certificate →" : "Track status →"}
          </button>
        </div>

        {/* Card 3: Payments */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs flex flex-col justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Latest Payment
            </span>
            <p className="mt-2 text-base font-extrabold text-slate-900 tabular-nums">
              {latestPayment
                ? formatEtb(
                    latestPayment.amount,
                    latestPayment.currency || "ETB"
                  )
                : "No Payments Yet"}
            </p>
            <div className="mt-1.5 flex items-center gap-2 text-xs text-slate-500">
              {latestPayment ? (
                <>
                  <StatusBadge variant={latestPayment.status} />
                  {latestPayment.paid_at && (
                    <span>{formatProfileDate(latestPayment.paid_at)}</span>
                  )}
                </>
              ) : (
                <span>Invoices appear after application review</span>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab("payments")}
            className="mt-4 text-left text-xs font-semibold text-[#007a6e] hover:underline cursor-pointer"
          >
            View payment history →
          </button>
        </div>
      </div>

      {/* Two-Column Focus: Digital Credential + Recent Updates */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 border-t-4 border-t-[#007a6e] p-6 shadow-xs flex flex-col justify-between">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#f0f8f7] text-[#007a6e]">
                  Official SEE Credential
                </span>
                <StatusBadge
                  variant={certStatus ?? (latestApp?.status || "none")}
                />
              </div>
              <h3 className="text-lg font-extrabold text-slate-900 mt-3 truncate">
                {orgOrHolderName}
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                {tier?.title || "No active membership tier"}
                {certNumber ? ` · ${certNumber}` : ""}
              </p>
              {latestApp?.status?.toLowerCase() === "rejected" &&
                latestApp.rejection_reason && (
                  <p className="mt-2 text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">
                    <strong>Rejection note:</strong>{" "}
                    {latestApp.rejection_reason}
                  </p>
                )}
            </div>

            <QrCodePreview
              size="sm"
              dimmed={!activeCert || certStatus !== "valid"}
              verificationCode={activeCert?.verification_code}
              verifyUrl={verifyUrl}
              certificateNumber={certNumber}
            />
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-mono text-slate-500">
              {certExpiry ? (
                <>
                  Valid through:{" "}
                  <strong className="text-slate-800">
                    {formatProfileDate(certExpiry)}
                  </strong>
                </>
              ) : (
                "Certificate activates upon approval & payment"
              )}
            </span>
            <div className="flex flex-wrap gap-2">
              {activeCert?.verification_code && (
                <Link
                  href={`/?verify=${encodeURIComponent(activeCert.verification_code)}`}
                  className="btn-outline text-xs px-3 py-1.5 rounded-lg"
                >
                  Public Verify Page
                </Link>
              )}
              <button
                type="button"
                onClick={() => onNavigateTab("membership")}
                className="btn-primary text-xs px-3.5 py-1.5 rounded-lg cursor-pointer"
              >
                {activeCert ? "Open Certificate" : "View Membership"}
              </button>
            </div>
          </div>
        </div>

        {/* Recent Updates */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-slate-900">
                Recent Updates
              </h3>
              <button
                type="button"
                onClick={() => onNavigateTab("notifications")}
                className="text-xs font-semibold text-[#007a6e] hover:underline cursor-pointer"
              >
                View all
              </button>
            </div>

            {recentNotifications.length === 0 ? (
              <div className="mt-4 rounded-xl border border-slate-100 bg-slate-50/70 p-4 text-xs text-slate-500">
                No updates yet. Apply for a membership tier to track approval
                and certificate milestones here.
              </div>
            ) : (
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
            )}
          </div>

          <Link
            href={ROUTES.EVENTS}
            className="btn-outline mt-4 w-full py-2 text-xs rounded-xl text-center"
          >
            Browse Upcoming SEE Events →
          </Link>
        </div>
      </div>
    </div>
  );
}
