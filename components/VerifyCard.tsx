"use client";

import { useRef, useState } from "react";

export default function VerifyCard() {
  const [certInput, setCertInput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isInputFocused, setIsInputFocused] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);

    // Basic front-end validation
    const trimmed = certInput.trim();
    if (!trimmed) {
      setError("Please enter a Certificate ID or scan/upload a QR code.");
      return;
    }

    setError(null);

    // TODO: Connect to future verification API endpoint (e.g. POST /api/verify-certificate)
    // For now, simulate certificate verification check on the front end
    setStatusMessage(
      `Checking certificate "${trimmed}"... (Verification API stub)`
    );
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setError(null);
      setCertInput(`QR_IMAGE:${file.name}`);
      setStatusMessage(`Loaded QR image: ${file.name}`);
    }
  };

  const handleCameraScan = () => {
    setError(null);
    setStatusMessage(
      "Camera scanner preview will open once camera integration is connected."
    );
  };

  const handleTrySample = () => {
    setError(null);
    setCertInput("SEE-2026-0418");
    setStatusMessage(
      'Checking certificate "SEE-2026-0418"... (Verification API stub)'
    );
  };

  return (
    <div
      className={`bg-white rounded-2xl p-6 sm:p-7 transition-all duration-200 ease-out border ${
        isInputFocused
          ? "border-[#007a6e]/50 shadow-[0_18px_44px_-12px_rgba(0,122,110,0.2)] ring-1 ring-[#007a6e]/20"
          : "border-slate-200/80 shadow-[0_14px_40px_-12px_rgba(15,35,56,0.12)]"
      }`}
    >
      {/* Card Header styling */}
      <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-100">
        <div className="flex items-center space-x-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#007a6e]/10 flex items-center justify-center text-[#007a6e]">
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
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#007a6e]/10 text-[#007a6e]">
          Official SEE
        </span>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          {/* Label + Try sample ID helper */}
          <div className="flex items-center justify-between mb-1.5">
            <label
              htmlFor="certificate-input"
              className="block text-xs font-semibold text-slate-700 tracking-wide uppercase"
            >
              Certificate ID or QR
            </label>
            <button
              type="button"
              onClick={handleTrySample}
              className="text-[11px] font-semibold text-[#007a6e] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007a6e] rounded-sm cursor-pointer"
            >
              Try sample ID
            </button>
          </div>

          {/* Large text input with camera and upload icon buttons inside right edge */}
          <div className="relative rounded-xl shadow-xs">
            <input
              id="certificate-input"
              type="text"
              value={certInput}
              onChange={(e) => {
                setCertInput(e.target.value);
                if (error) setError(null);
              }}
              onFocus={() => setIsInputFocused(true)}
              onBlur={() => setIsInputFocused(false)}
              placeholder="e.g. SEE-2026-XXXX or scan QR"
              aria-invalid={error ? "true" : "false"}
              aria-describedby={
                error ? "cert-error" : statusMessage ? "cert-status" : undefined
              }
              className={`block w-full rounded-xl py-3.5 pl-4 pr-24 text-sm sm:text-base text-slate-900 placeholder-slate-400 border transition-all duration-150 ease-out focus:outline-none ${
                error
                  ? "border-red-400 ring-2 ring-red-200"
                  : "border-slate-300 focus:border-[#007a6e] focus:ring-2 focus:ring-[#007a6e]/20"
              }`}
            />

            {/* Icon buttons container inside right edge */}
            <div className="absolute inset-y-0 right-1.5 flex items-center space-x-1">
              {/* Camera icon button (Scan QR) */}
              <button
                type="button"
                onClick={handleCameraScan}
                title="Scan QR with camera"
                aria-label="Scan QR code using camera"
                className="p-2 text-slate-500 hover:text-[#007a6e] hover:bg-slate-100 rounded-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007a6e] cursor-pointer"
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

              {/* Upload icon button (Upload QR image) */}
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                title="Upload QR image file"
                aria-label="Upload an image of the QR code"
                className="p-2 text-slate-500 hover:text-[#007a6e] hover:bg-slate-100 rounded-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007a6e] cursor-pointer"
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

              {/* Hidden file input */}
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

          {/* Validation error message */}
          {error && (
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
              <span>{error}</span>
            </p>
          )}
        </div>

        {/* Full-width "Check certificate" button, filled #007a6e */}
        <button
          type="submit"
          className="btn-primary w-full py-3.5 px-4 text-base rounded-[10px] font-semibold shadow-sm cursor-pointer"
        >
          Check certificate
        </button>

        {/* Elevated status feedback box */}
        {statusMessage && !error && (
          <div
            id="cert-status"
            role="status"
            aria-live="polite"
            className="animate-event-fade-up rounded-xl border border-[#007a6e]/25 bg-[#f0f8f7] p-3.5 text-xs font-medium text-[#007a6e] flex items-start gap-2"
          >
            <svg
              className="w-4 h-4 flex-shrink-0 mt-0.5"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z"
              />
            </svg>
            <span className="leading-relaxed">{statusMessage}</span>
          </div>
        )}
      </form>
    </div>
  );
}
