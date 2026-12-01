"use client";

import { useState } from "react";
import type { MemberProfileBundle } from "@/types/profile";
import { formatEtb } from "@/lib/profile";
import QrCodePreview from "./QrCodePreview";
import StatusBadge from "./StatusBadge";

interface ProfileMembershipTabProps {
  profile: MemberProfileBundle;
  onOpenPayModal: () => void;
  onOpenVerifyPreview: () => void;
}

export default function ProfileMembershipTab({
  profile,
  onOpenPayModal,
  onOpenVerifyPreview,
}: ProfileMembershipTabProps) {
  const [copiedLink, setCopiedLink] = useState(false);
  const [downloadNotice, setDownloadNotice] = useState<string | null>(null);

  const handleCopyLink = async () => {
    const url =
      typeof window !== "undefined"
        ? `${window.location.origin}${profile.certificate.verifyPath}`
        : profile.certificate.verifyPath;
    try {
      await navigator.clipboard?.writeText(url);
    } catch {
      // Clipboard may be unavailable in restricted contexts; still give feedback
    }
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleDownloadCertificate = () => {
    setDownloadNotice(
      `Certificate ${profile.certificate.certificateId} PDF export will connect to the certificate generator.`
    );
    setTimeout(() => setDownloadNotice(null), 3500);
  };

  return (
    <div className="benefit-panel-enter space-y-6">
      {/* 4-Step Lifecycle Strip */}
      <section className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs">
        <h2 className="text-sm font-bold text-slate-900 mb-4">
          Membership &amp; Verification Lifecycle
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          {profile.lifecycleSteps.map((step) => (
            <div
              key={step.number}
              className={`p-3.5 rounded-xl border ${
                step.completed
                  ? "bg-[#f0f8f7] border-[#007a6e]/25"
                  : "bg-slate-50 border-slate-200/80"
              }`}
            >
              <div
                className={`font-mono font-bold ${
                  step.completed ? "text-[#007a6e]" : "text-slate-400"
                }`}
              >
                {step.number} {step.completed ? "✓" : "•"}
              </div>
              <div className="font-bold text-slate-900 mt-1">{step.title}</div>
              <div className="text-[11px] text-slate-500 mt-0.5">
                {step.subtitle}
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Digital Certificate Credential */}
        <section className="lg:col-span-7 bg-gradient-to-br from-white to-[#f0f8f7] rounded-2xl border border-[#007a6e]/25 p-6 sm:p-7 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-[#007a6e]/15">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#007a6e]">
                  Digital Membership Certificate
                </span>
                <h2 className="text-xl font-extrabold text-slate-900 mt-1">
                  {profile.organization.organizationName}
                </h2>
              </div>
              <StatusBadge
                variant={profile.certificate.isActive ? "verified" : "pending_review"}
              />
            </div>

            <div className="mt-5 grid grid-cols-2 gap-4 text-xs">
              <div>
                <span className="text-slate-500 block">Certificate ID</span>
                <strong className="font-mono text-sm text-slate-900 tabular-nums">
                  {profile.certificate.isActive
                    ? profile.certificate.certificateId
                    : "Pending Activation"}
                </strong>
              </div>
              <div>
                <span className="text-slate-500 block">Category &amp; Tier</span>
                <strong className="text-slate-900">
                  {profile.tier.subcategoryTitle}
                </strong>
              </div>
              <div>
                <span className="text-slate-500 block">Issued Date</span>
                <strong className="text-slate-900">
                  {profile.certificate.issuedDate}
                </strong>
              </div>
              <div>
                <span className="text-slate-500 block">Expiration Date</span>
                <strong className="text-slate-900">
                  {profile.certificate.expiresDate}
                </strong>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-[#007a6e]/15 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <QrCodePreview size="sm" dimmed={!profile.certificate.isActive} />
                <p className="text-[11px] text-slate-600 max-w-[200px] leading-relaxed">
                  Scannable QR code verifies membership status via the public SEE
                  registry.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="btn-outline text-xs px-3 py-2 rounded-lg cursor-pointer"
                >
                  {copiedLink ? "Copied ✓" : "Copy Verify Link"}
                </button>
                <button
                  type="button"
                  onClick={onOpenVerifyPreview}
                  className="btn-outline text-xs px-3 py-2 rounded-lg cursor-pointer"
                >
                  Public Preview
                </button>
                <button
                  type="button"
                  disabled={!profile.certificate.isActive}
                  onClick={handleDownloadCertificate}
                  className="btn-primary text-xs px-4 py-2 rounded-lg cursor-pointer"
                >
                  Download PDF
                </button>
              </div>
            </div>

            {downloadNotice && (
              <p role="status" className="text-xs font-medium text-[#007a6e]">
                {downloadNotice}
              </p>
            )}
          </div>
        </section>

        {/* Membership Tier & Renewal Card */}
        <section className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs flex flex-col justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Current Membership Tier
            </span>
            <h2 className="text-lg font-extrabold text-slate-900 mt-1">
              {profile.tier.subcategoryTitle}
            </h2>
            <p className="text-xs text-slate-600 mt-1">
              {profile.tier.categoryTitle} · {profile.tier.billingCycleLabel}
            </p>

            <div className="mt-4 p-4 rounded-xl bg-slate-50 border border-slate-200/80">
              <div className="text-2xl font-extrabold text-[#007a6e] tabular-nums">
                {formatEtb(profile.tier.annualFeeEtb)}{" "}
                <span className="text-xs font-medium text-slate-500">/ year</span>
              </div>
              <div className="text-xs text-slate-500 mt-1">
                Next payment deadline:{" "}
                <strong className="text-slate-800">
                  {profile.tier.nextPaymentDeadline}
                </strong>
              </div>
            </div>

            {typeof profile.tier.volunteerHoursTarget === "number" && (
              <div className="mt-4 p-3.5 rounded-xl bg-[#f0f8f7] border border-[#007a6e]/15 text-xs">
                <div className="flex justify-between font-semibold text-slate-800">
                  <span>Student Volunteer Track</span>
                  <span className="tabular-nums text-[#007a6e]">
                    {profile.tier.volunteerHoursLogged ?? 0} /{" "}
                    {profile.tier.volunteerHoursTarget} hrs
                  </span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-white overflow-hidden">
                  <div
                    className="h-full bg-[#007a6e] rounded-full"
                    style={{
                      width: `${Math.min(
                        100,
                        ((profile.tier.volunteerHoursLogged ?? 0) /
                          profile.tier.volunteerHoursTarget) *
                          100
                      )}%`,
                    }}
                  />
                </div>
              </div>
            )}

            <ul className="mt-4 space-y-2 text-xs text-slate-600">
              {profile.tier.benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-2">
                  <span className="text-[#007a6e] font-bold mt-0.5" aria-hidden="true">
                    ✓
                  </span>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          <button
            type="button"
            onClick={onOpenPayModal}
            className="btn-primary mt-5 w-full py-2.5 text-sm rounded-[10px] cursor-pointer"
          >
            Make Annual Payment
          </button>
        </section>
      </div>
    </div>
  );
}
