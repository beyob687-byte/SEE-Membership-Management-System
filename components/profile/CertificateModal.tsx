"use client";

import { useEffect } from "react";
import { Printer, X, ShieldCheck, ExternalLink } from "lucide-react";
import type { BackendApplication, BackendCertificate } from "@/types/profile";
import type { AuthUser } from "@/lib/auth";
import {
  formatProfileDate,
  getCertificateExpiry,
  getCertificateHolderName,
  getCertificateIssuedAt,
  getCertificateNumber,
  getCertificateStatus,
  getCertificateTitle,
  getCertificateVerifyUrl,
} from "@/lib/profile";
import QrCodePreview from "./QrCodePreview";

export interface CertificateSheetProps {
  certificate: BackendCertificate;
  fallbackApp?: BackendApplication | null;
  fallbackUser?: AuthUser | null;
}

/**
 * Official Social Enterprise Ethiopia Membership Certificate sheet.
 * Styled to print cleanly on a single landscape page.
 */
export function OfficialSeeCertificate({
  certificate,
  fallbackApp,
  fallbackUser,
}: CertificateSheetProps) {
  const holderName = getCertificateHolderName(certificate, fallbackApp, fallbackUser);
  const membershipTitle = getCertificateTitle(certificate, fallbackApp);
  const certNumber = getCertificateNumber(certificate) || "PENDING";
  const issuedAt = getCertificateIssuedAt(certificate);
  const expiresAt = getCertificateExpiry(certificate);
  const certStatus = getCertificateStatus(certificate);
  const verifyUrl = getCertificateVerifyUrl(certificate);

  return (
    <div className="see-certificate-sheet relative w-full max-w-[980px] mx-auto bg-white text-[#16324f] shadow-xl rounded-xl overflow-hidden border-[10px] border-[#163149]">
      {/* Inner Ornamental Double Frame */}
      <div className="m-2.5 sm:m-3.5 border-2 border-[#c8a24b] rounded-md p-6 sm:p-10 relative bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(22, 49, 73,0.06),transparent_65%),#ffffff]">
        {/* Corner Accent Marks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-2 left-2 w-8 h-8 border-t-[3px] border-l-[3px] border-[#163149]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-2 right-2 w-8 h-8 border-t-[3px] border-r-[3px] border-[#163149]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2 left-2 w-8 h-8 border-b-[3px] border-l-[3px] border-[#163149]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2 right-2 w-8 h-8 border-b-[3px] border-r-[3px] border-[#163149]"
        />

        {/* Revoked / Expired Watermark if applicable */}
        {certStatus !== "valid" && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center z-10"
          >
            <span className="text-5xl sm:text-7xl font-black uppercase tracking-[0.25em] text-rose-600/15 -rotate-12 border-4 border-rose-600/20 px-8 py-3 rounded-xl">
              {certStatus === "revoked" ? "REVOKED" : "EXPIRED"}
            </span>
          </div>
        )}

        {/* Header: SEE Logo & Organization Name */}
        <div className="relative z-20 flex flex-col items-center text-center">
          <div className="flex items-center justify-center gap-3 mb-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/SEE-logo.jpg"
              alt="Social Enterprise Ethiopia Logo"
              className="h-16 sm:h-20 w-auto object-contain rounded"
            />
          </div>

          <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.28em] text-[#163149]">
            Social Enterprise Ethiopia
          </p>

          <h1 className="mt-2 text-2xl sm:text-4xl font-extrabold tracking-[0.1em] text-[#16324f] uppercase font-serif">
            CERTIFICATE OF MEMBERSHIP
          </h1>

          <div className="mt-2.5 flex items-center gap-3 w-48 sm:w-64">
            <div className="h-[1.5px] flex-1 bg-gradient-to-r from-transparent to-[#c8a24b]" />
            <span className="text-[#c8a24b] text-xs">◆</span>
            <div className="h-[1.5px] flex-1 bg-gradient-to-l from-transparent to-[#c8a24b]" />
          </div>

          <p className="mt-5 text-sm sm:text-base italic text-slate-600">
            This certificate is proudly presented to
          </p>

          {/* Holder / Organization Name */}
          <div className="mt-3 px-4 py-1.5 border-b-2 border-[#16324f]/25 min-w-[260px] sm:min-w-[420px]">
            <p className="text-2xl sm:text-3xl font-extrabold text-[#16324f] tracking-tight">
              {holderName}
            </p>
          </div>

          <p className="mt-4 text-xs sm:text-sm font-bold uppercase tracking-[0.26em] text-[#163149]">
            AS
          </p>

          {/* Membership Category / Designation */}
          <div className="mt-2 inline-flex items-center gap-2 rounded-full bg-[#edf1f2] border border-[#163149]/30 px-5 py-1.5">
            <span className="text-sm sm:text-lg font-extrabold text-[#163149] tracking-wide uppercase">
              {membershipTitle}
            </span>
          </div>

          {/* Official Statement */}
          <p className="mt-5 max-w-2xl text-xs sm:text-[13px] leading-relaxed text-slate-700">
            In recognition of meeting the accreditation standards and governance
            principles of <strong>Social Enterprise Ethiopia (SEE)</strong>. The
            named holder is hereby registered as a recognized member in good
            standing and is entitled to all rights, representation, ecosystem
            privileges, and network benefits conferred by this membership
            designation.
          </p>
        </div>

        {/* Metadata Strip + QR Code */}
        <div className="relative z-20 mt-7 pt-5 border-t border-slate-200/80 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
          {/* Dates & Certificate No */}
          <div className="sm:col-span-9 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
            <div className="rounded-lg bg-slate-50/90 border border-slate-200/70 px-3.5 py-2.5">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-500">
                SEE Certification Date
              </span>
              <strong className="mt-0.5 block text-xs sm:text-sm font-bold text-[#16324f]">
                {formatProfileDate(issuedAt)}
              </strong>
            </div>

            <div className="rounded-lg bg-slate-50/90 border border-slate-200/70 px-3.5 py-2.5">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-500">
                SEE Certification Expiration Date
              </span>
              <strong className="mt-0.5 block text-xs sm:text-sm font-bold text-[#16324f]">
                {formatProfileDate(expiresAt)}
              </strong>
            </div>

            <div className="rounded-lg bg-[#edf1f2] border border-[#163149]/25 px-3.5 py-2.5">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-[#163149]">
                Certificate No
              </span>
              <strong className="mt-0.5 block text-xs sm:text-sm font-mono font-extrabold text-[#16324f] tabular-nums">
                {certNumber}
              </strong>
            </div>
          </div>

          {/* Scannable Verification QR */}
          <div className="sm:col-span-3 flex flex-col items-center sm:items-end justify-center">
            <QrCodePreview
              size="certificate"
              verificationCode={certificate.verification_code}
              verifyUrl={verifyUrl}
              certificateNumber={certNumber}
            />
            <span className="mt-1 text-[9.5px] font-semibold uppercase tracking-wider text-slate-500 text-center">
              Scan to Verify Authenticity
            </span>
          </div>
        </div>

        {/* Signatory Block */}
        <div className="relative z-20 mt-7 pt-5 border-t border-slate-200/70 grid grid-cols-3 gap-4 sm:gap-8 text-center">
          <div>
            <div className="h-9 flex items-end justify-center">
              <span className="font-serif italic text-sm text-[#16324f]/70 select-none">
                Social Enterprise Ethiopia
              </span>
            </div>
            <div className="mt-1 border-t border-slate-400/70 pt-1.5">
              <p className="text-xs font-extrabold text-[#16324f] uppercase tracking-wider">
                President
              </p>
              <p className="text-[10px] text-slate-500">
                Social Enterprise Ethiopia
              </p>
            </div>
          </div>

          <div>
            <div className="h-9 flex items-end justify-center">
              <span className="font-serif italic text-sm text-[#16324f]/70 select-none">
                Board of Directors
              </span>
            </div>
            <div className="mt-1 border-t border-slate-400/70 pt-1.5">
              <p className="text-xs font-extrabold text-[#16324f] uppercase tracking-wider">
                Board Chair
              </p>
              <p className="text-[10px] text-slate-500">
                Social Enterprise Ethiopia
              </p>
            </div>
          </div>

          <div>
            <div className="h-9 flex items-end justify-center">
              <span className="font-serif italic text-sm text-[#16324f]/70 select-none">
                SEE Secretariat
              </span>
            </div>
            <div className="mt-1 border-t border-slate-400/70 pt-1.5">
              <p className="text-xs font-extrabold text-[#16324f] uppercase tracking-wider">
                Chief Executive
              </p>
              <p className="text-[10px] text-slate-500">
                Social Enterprise Ethiopia
              </p>
            </div>
          </div>
        </div>

        {/* Footer verification bar */}
        <div className="relative z-20 mt-5 flex flex-wrap items-center justify-between gap-2 text-[10px] text-slate-400">
          <span>Addis Ababa, Ethiopia · www.socialenterpriseethiopia.org</span>
          <span className="font-mono">
            Verification Code: {certificate.verification_code}
          </span>
        </div>
      </div>
    </div>
  );
}

interface CertificateModalProps {
  certificate: BackendCertificate | null;
  fallbackApp?: BackendApplication | null;
  fallbackUser?: AuthUser | null;
  onClose: () => void;
}

export default function CertificateModal({
  certificate,
  fallbackApp,
  fallbackUser,
  onClose,
}: CertificateModalProps) {
  useEffect(() => {
    if (!certificate) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [certificate, onClose]);

  if (!certificate) return null;

  const verifyUrl = getCertificateVerifyUrl(certificate);

  const handlePrint = () => {
    document.body.classList.add("printing-see-certificate");
    window.print();
    window.setTimeout(() => {
      document.body.classList.remove("printing-see-certificate");
    }, 300);
  };

  return (
    <div
      className="see-cert-modal-backdrop fixed inset-0 z-[100] bg-slate-900/70 backdrop-blur-xs overflow-y-auto p-4 sm:p-6 flex flex-col items-center justify-start sm:justify-center"
      role="dialog"
      aria-modal="true"
      aria-label="Official SEE Membership Certificate"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[1000px] space-y-4 my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Toolbar (hidden when printing) */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3 bg-white/95 backdrop-blur rounded-2xl px-5 py-3 shadow-md border border-slate-200">
          <div className="flex items-center gap-2 text-sm font-bold text-[#16324f]">
            <ShieldCheck className="w-5 h-5 text-[#163149]" />
            <span>Official SEE Membership Certificate</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {verifyUrl && (
              <a
                href={verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline text-xs px-3.5 py-2 rounded-xl gap-1.5"
              >
                <span>Verify Link</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}

            <button
              type="button"
              onClick={handlePrint}
              className="btn-primary text-xs px-4 py-2 rounded-xl gap-1.5 cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Save PDF</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close certificate preview"
              className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable Certificate */}
        <div className="see-certificate-print-root">
          <OfficialSeeCertificate
            certificate={certificate}
            fallbackApp={fallbackApp}
            fallbackUser={fallbackUser}
          />
        </div>
      </div>
    </div>
  );
}
