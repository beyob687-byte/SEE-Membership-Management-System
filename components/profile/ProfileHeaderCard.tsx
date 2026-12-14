"use client";

import Link from "next/link";
import type { MemberDashboardData } from "@/types/profile";
import {
  formatEtb,
  getCertificateNumber,
  getCertificateStatus,
  getInitials,
} from "@/lib/profile";
import { ROUTES } from "@/lib/routes";
import StatusBadge from "./StatusBadge";

interface ProfileHeaderCardProps {
  data: MemberDashboardData;
  onNavigateTab: (tab: "membership" | "payments") => void;
}

export default function ProfileHeaderCard({
  data,
  onNavigateTab,
}: ProfileHeaderCardProps) {
  const { user, applications, certificates, payments } = data;
  const latestApp = applications[0] ?? null;
  const activeCert = certificates[0] ?? null;
  const certNumber = getCertificateNumber(activeCert);
  const certStatus = activeCert ? getCertificateStatus(activeCert) : null;

  const appStatus = latestApp ? (latestApp.status || "pending").toLowerCase() : "none";
  const tierTitle = latestApp?.membership_types?.title || "No Membership Tier Yet";
  const pendingPayment = payments.find(
    (p) => (p.status || "").toLowerCase() === "pending"
  );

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
            {getInitials(user.full_name)}
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight truncate">
                {user.full_name}
              </h1>
              <StatusBadge
                variant={
                  certStatus === "valid"
                    ? "active"
                    : appStatus
                }
                labelOverride={
                  certStatus === "valid"
                    ? "Active Member · Verified"
                    : appStatus === "pending"
                      ? "Application Pending"
                      : appStatus === "approved"
                        ? "Application Approved"
                        : appStatus === "rejected"
                          ? "Application Rejected"
                          : "No Application Yet"
                }
              />
            </div>

            <p className="mt-1 text-xs sm:text-sm text-slate-500 flex flex-wrap items-center gap-x-2 gap-y-1">
              <span>{user.email}</span>
              <span aria-hidden="true">·</span>
              <span>{tierTitle}</span>
              {certNumber && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>
                    Certificate:{" "}
                    <strong className="font-mono font-semibold text-slate-800 tabular-nums">
                      {certNumber}
                    </strong>
                  </span>
                </>
              )}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {!latestApp || appStatus === "rejected" ? (
            <Link
              href={ROUTES.MEMBERSHIP}
              className="btn-primary text-xs sm:text-sm px-4 sm:px-5 py-2.5 rounded-[10px] shadow-sm"
            >
              {appStatus === "rejected" ? "Submit New Application" : "Apply for Membership"}
            </Link>
          ) : (
            <>
              <button
                type="button"
                onClick={() => onNavigateTab("membership")}
                className="btn-outline text-xs sm:text-sm px-4 py-2.5 rounded-[10px] cursor-pointer"
              >
                View Application
              </button>
              <button
                type="button"
                onClick={() => onNavigateTab("payments")}
                className="btn-primary text-xs sm:text-sm px-4 sm:px-5 py-2.5 rounded-[10px] shadow-sm cursor-pointer"
              >
                Payments &amp; Fees
              </button>
            </>
          )}
        </div>
      </section>

      {/* Rejection Alert Banner */}
      {appStatus === "rejected" && latestApp && (
        <div
          role="alert"
          className="rounded-2xl border border-rose-200 bg-rose-50/90 p-4 sm:px-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-rose-950"
        >
          <div>
            <p className="text-sm font-bold">
              Your {tierTitle} application was not approved
            </p>
            <p className="text-xs text-rose-900/90 mt-1 leading-relaxed">
              <strong>Reason:</strong>{" "}
              {latestApp.rejection_reason ||
                "No specific reason was provided. Please review your details and contact SEE if needed."}
            </p>
          </div>
          <Link
            href={ROUTES.MEMBERSHIP}
            className="btn-primary text-xs px-4 py-2.5 rounded-[10px] shrink-0"
          >
            Re-apply Now
          </Link>
        </div>
      )}

      {/* Pending Review Banner */}
      {appStatus === "pending" && (
        <div
          role="status"
          className="rounded-2xl border border-sky-200 bg-sky-50/90 p-4 sm:px-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-sky-950"
        >
          <div>
            <p className="text-sm font-bold">
              Membership application pending Secretariat review
            </p>
            <p className="text-xs text-sky-900/85 mt-0.5">
              We have received your application for {tierTitle}. Once approved
              and your membership fee is confirmed, your digital certificate
              will appear here automatically.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab("membership")}
            className="btn-outline bg-white text-xs px-4 py-2 rounded-[10px] shrink-0 cursor-pointer"
          >
            Review Submission
          </button>
        </div>
      )}

      {/* Pending Payment Notice */}
      {pendingPayment && (
        <div
          role="status"
          className="rounded-2xl border border-amber-200 bg-amber-50/90 p-4 sm:px-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-amber-950"
        >
          <div>
            <p className="text-sm font-bold">
              Pending Membership Fee:{" "}
              {formatEtb(pendingPayment.amount, pendingPayment.currency || "ETB")}
            </p>
            <p className="text-xs text-amber-900/85 mt-0.5">
              A membership fee invoice is awaiting payment. Online Chapa
              checkout integration is coming soon.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab("payments")}
            className="btn-outline bg-white text-xs px-4 py-2 rounded-[10px] shrink-0 cursor-pointer"
          >
            View Payment Details
          </button>
        </div>
      )}
    </div>
  );
}
