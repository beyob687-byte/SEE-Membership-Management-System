"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ApiError, apiFetch } from "@/lib/api";
import { formatProfileDate } from "@/lib/profile";
import type { BackendCertificate } from "@/types/profile";
import CertificateModal from "@/components/profile/CertificateModal";

interface CertificateVerifyResponse {
  holder_name: string;
  cert_number: string;
  issued_on: string;
  valid_until: string;
  result: "valid" | "expired" | "revoked";
  verification_code?: string;
  membership_title?: string | null;
  membership_category?: string | null;
}

type VerifyState =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "found"; data: CertificateVerifyResponse; searchedCode: string }
  | { kind: "not_found"; code: string }
  | { kind: "error"; message: string };

const RESULT_BADGE_STYLES: Record<
  CertificateVerifyResponse["result"],
  {
    label: string;
    containerClass: string;
    badgeClass: string;
    dotClass: string;
  }
> = {
  valid: {
    label: "Valid & Active",
    containerClass: "border-[#163149]/30 bg-[#edf1f2]",
    badgeClass: "bg-[#163149] text-white",
    dotClass: "bg-white",
  },
  expired: {
    label: "Expired",
    containerClass: "border-amber-200 bg-amber-50",
    badgeClass: "bg-amber-600 text-white",
    dotClass: "bg-white",
  },
  revoked: {
    label: "Revoked",
    containerClass: "border-rose-200 bg-rose-50",
    badgeClass: "bg-rose-600 text-white",
    dotClass: "bg-white",
  },
};

export default function VerifyCard() {
  const [certInput, setCertInput] = useState("");
  const [validationError, setValidationError] = useState<string | null>(null);
  const [helperNotice, setHelperNotice] = useState<string | null>(null);
  const [verifyState, setVerifyState] = useState<VerifyState>({ kind: "idle" });
  const [showCertModal, setShowCertModal] = useState(false);
  const [isInputFocused, setIsInputFocused] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const modalCertificate = useMemo<BackendCertificate | null>(() => {
    if (!showCertModal || verifyState.kind !== "found") return null;
    const { data, searchedCode } = verifyState;
    const membershipType = data.membership_title
      ? {
          id: "",
          category: data.membership_category || "",
          subcategory: "",
          title: data.membership_title,
          annual_fee: "",
          currency: "ETB",
          fee_note: null,
          is_active: true,
        }
      : null;

    return {
      id: data.cert_number,
      certificate_number: data.cert_number,
      cert_number: data.cert_number,
      verification_code: data.verification_code || searchedCode,
      status: data.result,
      issued_at: data.issued_on,
      issued_on: data.issued_on,
      expires_at: data.valid_until,
      valid_until: data.valid_until,
      revoked_at: data.result === "revoked" ? data.issued_on : null,
      membership_types: membershipType,
      applications: {
        full_name: data.holder_name,
        membership_types: membershipType,
      },
    };
  }, [showCertModal, verifyState]);

  const verifyCode = useCallback(async (rawCode: string) => {
    const code = rawCode.trim();
    if (!code) {
      setValidationError(
        "Please enter a Certificate ID or verification code."
      );
      setVerifyState({ kind: "idle" });
      setShowCertModal(false);
      return;
    }

    setValidationError(null);
    setHelperNotice(null);
    setVerifyState({ kind: "loading" });

    try {
      const data = await apiFetch<CertificateVerifyResponse>(
        `/certificates/verify/${encodeURIComponent(code)}`,
        { auth: false }
      );
      setVerifyState({ kind: "found", data, searchedCode: code });
      setShowCertModal(true);
    } catch (err) {
      setShowCertModal(false);
      if (err instanceof ApiError && err.status === 404) {
        setVerifyState({ kind: "not_found", code });
      } else {
        setVerifyState({
          kind: "error",
          message:
            err instanceof ApiError
              ? err.message
              : "Could not verify certificate right now. Please try again.",
        });
      }
    }
  }, []);

  // Automatically verify if arrived via QR link `/?verify=<code>`
  useEffect(() => {
    if (typeof window === "undefined") return;
    const codeFromQuery = new URLSearchParams(window.location.search).get(
      "verify"
    );
    if (codeFromQuery && codeFromQuery.trim()) {
      setCertInput(codeFromQuery.trim());
      void verifyCode(codeFromQuery.trim());
    }
  }, [verifyCode]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void verifyCode(certInput);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setValidationError(null);
      setHelperNotice(
        `Selected QR image "${file.name}". Automatic QR decoding will be added soon — you can enter the certificate ID or verification code directly above.`
      );
    }
  };

  const handleCameraScan = () => {
    setValidationError(null);
    setHelperNotice(
      "Point your device camera at the SEE certificate QR code to open the verification link directly, or enter the code above."
    );
  };

  const isLoading = verifyState.kind === "loading";

  return (
    <div
      className={`card transition-colors duration-200 ${
        isInputFocused ? "border-primary/40" : ""
      }`}
    >
      {/* Card Header */}
      <div className="mb-5 flex items-center justify-between border-b border-line pb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted text-primary">
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.8"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
              />
            </svg>
          </div>
          <div>
            <h2 className="text-base font-semibold leading-tight text-primary">
              Verify Certificate
            </h2>
            <p className="text-xs text-foreground/65">Official Authenticity Check</p>
          </div>
        </div>
        <span className="inline-flex items-center rounded-md bg-muted px-2.5 py-1 text-xs font-medium text-primary">
          Official SEE
        </span>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <label
            htmlFor="certificate-input"
            className="form-label"
          >
            Certificate ID or QR Code
          </label>

          {/* Input with camera and upload icon buttons inside right edge */}
          <div className="relative">
            <input
              id="certificate-input"
              type="text"
              value={certInput}
              onChange={(e) => {
                setCertInput(e.target.value);
                if (validationError) setValidationError(null);
              }}
              onFocus={() => setIsInputFocused(true)}
              onBlur={() => setIsInputFocused(false)}
              placeholder="e.g. SEE-2026-000123 or verification code"
              aria-invalid={validationError ? "true" : "false"}
              aria-describedby={
                validationError
                  ? "cert-error"
                  : helperNotice
                    ? "cert-helper"
                    : undefined
              }
              className={`form-input py-3 pl-3.5 pr-24 ${
                validationError
                  ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-200"
                  : ""
              }`}
            />

            {/* Icon buttons container inside right edge */}
            <div className="absolute inset-y-0 right-1.5 flex items-center space-x-1">
              <button
                type="button"
                onClick={handleCameraScan}
                title="Scan QR with camera"
                aria-label="Scan QR code using camera"
                className="p-2 text-slate-500 hover:text-[#163149] hover:bg-slate-100 rounded-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#163149] cursor-pointer"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zM18.75 10.5h.008v.008h-.008V10.5z"
                  />
                </svg>
              </button>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                title="Upload QR image file"
                aria-label="Upload an image of the QR code"
                className="p-2 text-slate-500 hover:text-[#163149] hover:bg-slate-100 rounded-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#163149] cursor-pointer"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
                  />
                </svg>
              </button>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
                aria-hidden="true"
                tabIndex={-1}
              />
            </div>
          </div>

          {validationError && (
            <p
              id="cert-error"
              role="alert"
              className="mt-2.5 text-xs font-medium text-red-600 flex items-center space-x-1.5"
            >
              <svg
                className="w-4 h-4 flex-shrink-0"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              </svg>
              <span>{validationError}</span>
            </p>
          )}
        </div>

        {/* Full-width "Check certificate" button */}
        <button
          type="submit"
          disabled={isLoading}
          className="btn-primary w-full py-3 disabled:cursor-wait"
        >
          {isLoading ? "Verifying certificate..." : "Check certificate"}
        </button>

        {/* Helper info notice (camera/upload) */}
        {helperNotice && !validationError && (
          <div
            id="cert-helper"
            role="status"
            aria-live="polite"
            className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-600 leading-relaxed"
          >
            {helperNotice}
          </div>
        )}

        {/* Verification Result: Found (valid / expired / revoked) */}
        {verifyState.kind === "found" && (() => {
          const { data } = verifyState;
          const style =
            RESULT_BADGE_STYLES[data.result] ?? RESULT_BADGE_STYLES.expired;

          return (
            <div
              role="status"
              aria-live="polite"
              className={`animate-event-fade-up rounded-xl border p-4 space-y-3 ${style.containerClass}`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold ${style.badgeClass}`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${style.dotClass}`}
                    aria-hidden="true"
                  />
                  {style.label}
                </span>
                <span className="font-mono text-xs font-bold text-slate-800 bg-white/80 px-2.5 py-0.5 rounded-md border border-slate-200">
                  {data.cert_number}
                </span>
              </div>

              <div className="pt-2 border-t border-black/5 space-y-1.5 text-xs">
                <div>
                  <span className="text-slate-500">Certificate Holder</span>
                  <p className="text-sm font-extrabold text-slate-900">
                    {data.holder_name}
                  </p>
                  {data.membership_title && (
                    <p className="text-xs font-semibold text-[#163149] mt-0.5">
                      {data.membership_title}
                    </p>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div>
                    <span className="text-slate-500 block">Issued On</span>
                    <strong className="text-slate-800">
                      {formatProfileDate(data.issued_on)}
                    </strong>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Valid Until</span>
                    <strong className="text-slate-800">
                      {formatProfileDate(data.valid_until)}
                    </strong>
                  </div>
                </div>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setShowCertModal(true)}
                    className="btn-primary w-full py-2 px-3 text-xs rounded-lg font-semibold cursor-pointer"
                  >
                    View Official Certificate
                  </button>
                </div>
              </div>
            </div>
          );
        })()}

        {/* Verification Result: 404 Not Found */}
        {verifyState.kind === "not_found" && (
          <div
            role="alert"
            aria-live="polite"
            className="animate-event-fade-up rounded-xl border border-rose-200 bg-rose-50 p-4 text-xs text-rose-900 space-y-1"
          >
            <div className="flex items-center gap-2 font-bold text-rose-800">
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] bg-rose-600 text-white">
                Not Found
              </span>
              <span>Certificate not found</span>
            </div>
            <p className="leading-relaxed text-rose-800/90">
              No SEE membership certificate matched{" "}
              <strong className="font-mono">{verifyState.code}</strong>. Please
              check the certificate number or verification code and try again.
            </p>
          </div>
        )}

        {/* Verification Result: Network / Server Error */}
        {verifyState.kind === "error" && (
          <div
            role="alert"
            aria-live="polite"
            className="animate-event-fade-up rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs font-medium text-amber-900"
          >
            {verifyState.message}
          </div>
        )}
      </form>

      <CertificateModal
        certificate={modalCertificate}
        showVerifyLink={false}
        onClose={() => setShowCertModal(false)}
      />
    </div>
  );
}
