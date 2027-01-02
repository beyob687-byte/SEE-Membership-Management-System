"use client";

import Link from "next/link";
import { useState } from "react";
import { ApiError, getBackendAssetUrl } from "@/lib/api";
import {
  deleteMyApplication,
  formatDetailLabel,
  formatDetailValue,
  formatEtb,
  formatProfileDate,
  getCertificateExpiry,
  getCertificateIssuedAt,
  getCertificateNumber,
  getCertificateStatus,
  parseApplicationDetails,
  parseMembershipReasons,
} from "@/lib/profile";
import { ROUTES } from "@/lib/routes";
import type { BackendApplication, MemberDashboardData } from "@/types/profile";
import QrCodePreview from "./QrCodePreview";
import StatusBadge from "./StatusBadge";

interface ProfileMembershipTabProps {
  data: MemberDashboardData;
  onRefresh: () => Promise<void>;
}

export default function ProfileMembershipTab({
  data,
  onRefresh,
}: ProfileMembershipTabProps) {
  const { applications, certificates } = data;
  const activeCert = certificates[0] ?? null;

  const [copiedLink, setCopiedLink] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);

  const certNumber = getCertificateNumber(activeCert);
  const certIssued = getCertificateIssuedAt(activeCert);
  const certExpiry = getCertificateExpiry(activeCert);
  const certStatus = activeCert ? getCertificateStatus(activeCert) : null;
  const verificationCode = activeCert?.verification_code ?? null;

  const verifyUrl =
    verificationCode && typeof window !== "undefined"
      ? `${window.location.origin}/?verify=${encodeURIComponent(verificationCode)}`
      : verificationCode
        ? `/?verify=${encodeURIComponent(verificationCode)}`
        : null;

  const handleCopyVerifyLink = async () => {
    if (!verifyUrl) return;
    try {
      await navigator.clipboard?.writeText(verifyUrl);
    } catch {
      // Ignore clipboard failures in restricted contexts
    }
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleDeleteApplication = async (applicationId: string) => {
    setActionError(null);
    setActionSuccess(null);
    setDeletingId(applicationId);
    try {
      await deleteMyApplication(applicationId);
      setConfirmDeleteId(null);
      setActionSuccess("Pending application withdrawn successfully.");
      await onRefresh();
    } catch (err) {
      setActionError(
        err instanceof ApiError
          ? err.message
          : "Could not delete the application. Please try again."
      );
    } finally {
      setDeletingId(null);
    }
  };

  const latestApp: BackendApplication | null = applications[0] ?? null;
  const certHolderName =
    activeCert?.applications?.full_name ||
    latestApp?.full_name ||
    data.user.full_name;
  const certTierTitle =
    activeCert?.membership_types?.title ||
    activeCert?.applications?.membership_types?.title ||
    latestApp?.membership_types?.title ||
    "SEE Membership";

  return (
    <div className="benefit-panel-enter space-y-6">
      {actionError && (
        <div
          role="alert"
          className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-800"
        >
          {actionError}
        </div>
      )}

      {actionSuccess && (
        <div
          role="status"
          className="rounded-xl border border-[#163149]/25 bg-[#edf1f2] px-4 py-3 text-xs font-semibold text-[#163149]"
        >
          {actionSuccess}
        </div>
      )}

      {/* Digital Certificate Credential */}
      <section className="bg-gradient-to-br from-white to-[#edf1f2] rounded-2xl border border-[#163149]/25 p-6 sm:p-7 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-[#163149]/15">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#163149]">
              Digital Membership Certificate
            </span>
            <h2 className="text-xl font-extrabold text-slate-900 mt-1">
              {certHolderName}
            </h2>
          </div>
          <StatusBadge
            variant={certStatus ?? "pending_review"}
            labelOverride={activeCert ? undefined : "Not Issued Yet"}
          />
        </div>

        {activeCert ? (
          <>
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
              <div>
                <span className="text-slate-500 block">Certificate Number</span>
                <strong className="font-mono text-sm text-slate-900 tabular-nums">
                  {certNumber || "—"}
                </strong>
              </div>
              <div>
                <span className="text-slate-500 block">Membership Tier</span>
                <strong className="text-slate-900">{certTierTitle}</strong>
              </div>
              <div>
                <span className="text-slate-500 block">Issued On</span>
                <strong className="text-slate-900">
                  {formatProfileDate(certIssued)}
                </strong>
              </div>
              <div>
                <span className="text-slate-500 block">Valid Until</span>
                <strong className="text-slate-900">
                  {formatProfileDate(certExpiry)}
                </strong>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-[#163149]/15 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <QrCodePreview
                  size="md"
                  dimmed={certStatus !== "valid"}
                  verificationCode={verificationCode}
                  verifyUrl={verifyUrl}
                  certificateNumber={certNumber}
                  showLabel
                />
                <div className="text-xs text-slate-600 space-y-1 max-w-xs">
                  <p className="font-semibold text-slate-800">
                    Verification Code:{" "}
                    <span className="font-mono text-[#163149]">
                      {verificationCode}
                    </span>
                  </p>
                  <p className="text-[11px] leading-relaxed">
                    Anyone can verify this certificate on the SEE public home
                    page using the certificate number or verification code.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleCopyVerifyLink}
                  className="btn-outline text-xs px-3.5 py-2 rounded-lg cursor-pointer"
                >
                  {copiedLink ? "Copied ✓" : "Copy Verify Link"}
                </button>
                {verificationCode && (
                  <Link
                    href={`/?verify=${encodeURIComponent(verificationCode)}`}
                    className="btn-outline text-xs px-3.5 py-2 rounded-lg"
                  >
                    Open Public Verify
                  </Link>
                )}
                {activeCert.id && (
                  <Link
                    href={`/profile/certificate/${encodeURIComponent(activeCert.id)}`}
                    className="btn-primary text-xs px-4 py-2 rounded-lg"
                  >
                    View / Print Certificate
                  </Link>
                )}
              </div>
            </div>
          </>
        ) : (
          <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-600">
            <p className="max-w-xl leading-relaxed">
              No active certificate has been issued for your account yet. Your
              official SEE membership certificate with a unique certificate
              number and QR verification code will unlock once your application
              is approved and annual fee payment is confirmed.
            </p>
            <QrCodePreview size="sm" dimmed />
          </div>
        )}
      </section>

      {/* Applications List (Submitted Details + Documents + Delete Pending) */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              My Membership Applications
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Review your submitted application details and supporting
              documents.
            </p>
          </div>
          <Link
            href={ROUTES.MEMBERSHIP}
            className="btn-outline text-xs px-3.5 py-2 rounded-lg"
          >
            + New Application
          </Link>
        </div>

        {applications.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200/80 p-10 text-center shadow-xs">
            <h3 className="text-base font-bold text-slate-900">
              No membership applications yet
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
              Choose the membership category that best matches your enterprise,
              institution, or individual profile to get started.
            </p>
            <div className="mt-6">
              <Link
                href={ROUTES.MEMBERSHIP}
                className="btn-primary text-sm px-6 py-2.5 rounded-xl inline-flex"
              >
                Choose Membership Category
              </Link>
            </div>
          </div>
        ) : (
          applications.map((app) => {
            const status = (app.status || "pending").toLowerCase();
            const isPending = status === "pending";
            const details = parseApplicationDetails(app.details);
            const detailEntries = Object.entries(details).filter(
              ([, val]) =>
                val !== null &&
                val !== undefined &&
                val !== "" &&
                !(Array.isArray(val) && val.length === 0)
            );
            const reasons = parseMembershipReasons(app.membership_reasons);
            const docs = app.documents ?? [];

            return (
              <article
                key={app.id}
                className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-5"
              >
                {/* Application Header */}
                <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-slate-100">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-extrabold text-slate-900">
                        {app.membership_types?.title || "Membership Application"}
                      </h3>
                      <StatusBadge variant={status} />
                    </div>
                    <p className="mt-1 text-xs text-slate-500">
                      Submitted {formatProfileDate(app.created_at)}
                      {app.membership_types && (
                        <>
                          {" · "}
                          <span className="font-semibold text-[#163149]">
                            {formatEtb(
                              app.membership_types.annual_fee,
                              app.membership_types.currency || "ETB"
                            )}
                            /yr
                          </span>
                        </>
                      )}
                    </p>
                  </div>

                  {isPending && (
                    <div className="flex items-center gap-2">
                      {confirmDeleteId === app.id ? (
                        <div className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs">
                          <span className="font-medium text-rose-800">
                            Withdraw application?
                          </span>
                          <button
                            type="button"
                            disabled={deletingId === app.id}
                            onClick={() => handleDeleteApplication(app.id)}
                            className="rounded-lg bg-rose-600 px-2.5 py-1 font-semibold text-white hover:bg-rose-700 cursor-pointer disabled:opacity-60"
                          >
                            {deletingId === app.id ? "Deleting..." : "Confirm"}
                          </button>
                          <button
                            type="button"
                            disabled={deletingId === app.id}
                            onClick={() => setConfirmDeleteId(null)}
                            className="rounded-lg px-2 py-1 font-medium text-slate-600 hover:bg-white cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(app.id)}
                          className="rounded-lg border border-rose-200 bg-white px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-50 transition-colors cursor-pointer"
                        >
                          Delete Pending Application
                        </button>
                      )}
                    </div>
                  )}
                </div>

                {/* Rejection Reason */}
                {status === "rejected" && app.rejection_reason && (
                  <div
                    role="alert"
                    className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-900"
                  >
                    <strong className="font-bold">Rejection Reason:</strong>{" "}
                    {app.rejection_reason}
                  </div>
                )}

                {/* Applicant Contact Info */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                    Applicant Information
                  </h4>
                  <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
                    <div className="p-3 rounded-xl bg-slate-50/80 border border-slate-100">
                      <dt className="text-slate-500">Full Name</dt>
                      <dd className="font-semibold text-slate-900 mt-0.5">
                        {app.full_name || "—"}
                      </dd>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-50/80 border border-slate-100">
                      <dt className="text-slate-500">Email</dt>
                      <dd className="font-semibold text-slate-900 mt-0.5 break-all">
                        {app.email || "—"}
                      </dd>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-50/80 border border-slate-100">
                      <dt className="text-slate-500">Phone</dt>
                      <dd className="font-semibold text-slate-900 mt-0.5">
                        {app.phone || "—"}
                      </dd>
                    </div>
                    {app.national_id && (
                      <div className="p-3 rounded-xl bg-slate-50/80 border border-slate-100">
                        <dt className="text-slate-500">National ID</dt>
                        <dd className="font-semibold text-slate-900 mt-0.5">
                          {app.national_id}
                        </dd>
                      </div>
                    )}
                    {app.referral_source && (
                      <div className="p-3 rounded-xl bg-slate-50/80 border border-slate-100">
                        <dt className="text-slate-500">Referral Source</dt>
                        <dd className="font-semibold text-slate-900 mt-0.5">
                          {app.referral_source}
                        </dd>
                      </div>
                    )}
                    {reasons.length > 0 && (
                      <div className="p-3 rounded-xl bg-slate-50/80 border border-slate-100 sm:col-span-2 lg:col-span-3">
                        <dt className="text-slate-500">
                          Reasons for Joining SEE
                        </dt>
                        <dd className="font-semibold text-slate-900 mt-0.5">
                          {reasons.join(", ")}
                        </dd>
                      </div>
                    )}
                  </dl>
                </div>

                {/* Category-Specific Submitted Details */}
                {detailEntries.length > 0 && (
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                      Submitted Membership Details
                    </h4>
                    <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      {detailEntries.map(([key, val]) => (
                        <div
                          key={key}
                          className="p-3 rounded-xl bg-slate-50/80 border border-slate-100"
                        >
                          <dt className="text-slate-500">
                            {formatDetailLabel(key)}
                          </dt>
                          <dd className="font-semibold text-slate-900 mt-0.5 break-words whitespace-pre-line">
                            {formatDetailValue(val)}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                )}

                {/* Uploaded Documents */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                    Uploaded Supporting Documents ({docs.length})
                  </h4>
                  {docs.length === 0 ? (
                    <p className="text-xs text-slate-500">
                      No supporting documents were attached to this application.
                    </p>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      {docs.map((doc) => {
                        const docUrl = getBackendAssetUrl(doc.storage_path);
                        const docLabel = formatDetailLabel(
                          doc.document_type ||
                            doc.doc_type ||
                            doc.field_name ||
                            "Document"
                        );
                        const fileName =
                          doc.file_name ||
                          doc.original_name ||
                          doc.storage_path.split("/").pop() ||
                          "View document";

                        return (
                          <div
                            key={doc.id}
                            className="p-3.5 rounded-xl border border-slate-200/80 bg-slate-50/50 flex items-center justify-between gap-3"
                          >
                            <div className="min-w-0">
                              <span className="font-bold text-slate-900 block">
                                {docLabel}
                              </span>
                              <span className="font-mono text-[11px] text-slate-600 block truncate mt-0.5">
                                {fileName}
                              </span>
                            </div>
                            {docUrl && (
                              <a
                                href={docUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-outline text-xs px-3 py-1.5 rounded-lg shrink-0"
                              >
                                View File
                              </a>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </article>
            );
          })
        )}
      </section>
    </div>
  );
}
