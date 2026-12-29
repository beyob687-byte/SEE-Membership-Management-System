"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ApiError, apiFetch } from "@/lib/api";
import { formatProfileDate } from "@/lib/profile";

interface CertificateVerifyResponse {
  holder_name: string;
  cert_number: string;
  issued_on: string;
  valid_until: string;
  result: "valid" | "expired" | "revoked";
}

type VerifyState =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "found"; data: CertificateVerifyResponse }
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
  const [isInputFocused, setIsInputFocused] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const verifyCode = useCallback(async (rawCode: string) => {
    const code = rawCode.trim();
    if (!code) {
      setValidationError(
        "Please enter a Certificate ID or verification code."
      );
      setVerifyState({ kind: "idle" });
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
      setVerifyState({ kind: "found", data });
    } catch (err) {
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
      className={`bg-white rounded-2xl p-6 sm:p-7 transition-all duration-200 ease-out border ${
        isInputFocused
          ? "border-[#163149]/50 shadow-[0_18px_44px_-12px_rgba(22, 49, 73,0.2)] ring-1 ring-[#163149]/20"
          : "border-slate-200/80 shadow-[0_14px_40px_-12px_rgba(15,35,56,0.12)]"
      }`}
    >
      {/* Card Header */}
      <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-100">
        <div className="flex items-center space-x-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#163149]/10 flex items-center justify-center text-[#163149]">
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
                d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
              />
            </svg>
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900 leading-tight">
              Verify Certificate
            </h2>
            <p className="text-xs text-slate-500">Official Authenticity Check</p>
          </div>
        </div>
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#163149]/10 text-[#163149]">
          Official SEE
        </span>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <label
            htmlFor="certificate-input"
            className="block text-xs font-semibold text-slate-700 tracking-wide uppercase mb-1.5"
          >
            Certificate ID or QR
          </label>

          {/* Large text input with camera and upload icon buttons inside right edge */}
          <div className="relative rounded-xl shadow-xs">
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
              className={`block w-full rounded-xl py-3.5 pl-4 pr-24 text-sm sm:text-base text-slate-900 placeholder-slate-400 border transition-all duration-150 ease-out focus:outline-none ${
                validationError
                  ? "border-red-400 ring-2 ring-red-200"
                  : "border-slate-300 focus:border-[#163149] focus:ring-2 focus:ring-[#163149]/20"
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
          className="btn-primary w-full py-3.5 px-4 text-base rounded-[10px] font-semibold shadow-sm cursor-pointer disabled:opacity-70 disabled:cursor-wait"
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
    </div>
  );
}
