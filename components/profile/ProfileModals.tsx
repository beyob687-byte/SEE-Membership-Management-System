"use client";

import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import type { EventRequestItem, MemberProfileBundle, PaymentRecord } from "@/types/profile";
import {
  formatEtb,
  submitMockAnnualPayment,
  submitMockEventRequest,
} from "@/lib/profile";
import StatusBadge from "./StatusBadge";

function ModalShell({
  title,
  subtitle,
  onClose,
  maxWidthClass = "max-w-lg",
  children,
}: {
  title: string;
  subtitle?: string;
  onClose: () => void;
  maxWidthClass?: string;
  children: ReactNode;
}) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
        className={`bg-white rounded-2xl border border-slate-200 ${maxWidthClass} w-full p-6 shadow-2xl benefit-panel-enter max-h-[90vh] overflow-y-auto`}
      >
        <div className="flex items-start justify-between gap-4 pb-3 border-b border-slate-100">
          <div>
            <h2 className="text-base font-extrabold text-slate-900">{title}</h2>
            {subtitle && (
              <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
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
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <div className="mt-4">{children}</div>
      </div>
    </div>
  );
}

export function AnnualPaymentModal({
  profile,
  onClose,
  onPaymentSuccess,
}: {
  profile: MemberProfileBundle;
  onClose: () => void;
  onPaymentSuccess: (record: PaymentRecord) => void;
}) {
  const [method, setMethod] = useState("Telebirr Business");
  const [submitting, setSubmitting] = useState(false);

  const handlePay = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const record = await submitMockAnnualPayment({
      amountEtb: profile.tier.annualFeeEtb,
      method,
      yearLabel: "FY 2027",
    });
    setSubmitting(false);
    onPaymentSuccess(record);
  };

  return (
    <ModalShell
      title="Annual Membership Payment"
      subtitle="Mock payment checkout UI ready for gateway integration"
      onClose={onClose}
      maxWidthClass="max-w-md"
    >
      <form onSubmit={handlePay} className="space-y-4 text-xs">
        <div className="p-4 rounded-xl bg-[#f0f8f7] border border-[#007a6e]/20 flex items-center justify-between gap-3">
          <div>
            <div className="font-bold text-slate-900">
              {profile.tier.subcategoryTitle}
            </div>
            <div className="text-slate-600 mt-0.5">
              Renews membership for 12 months
            </div>
          </div>
          <div className="text-lg font-extrabold text-[#007a6e] tabular-nums">
            {formatEtb(profile.tier.annualFeeEtb)}
          </div>
        </div>

        <fieldset className="space-y-2">
          <legend className="font-semibold text-slate-700 mb-1">
            Select Payment Method
          </legend>
          {["Telebirr Business", "CBE Birr", "Bank Transfer / Receipt"].map(
            (opt) => (
              <label
                key={opt}
                className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-colors ${
                  method === opt
                    ? "border-[#007a6e] bg-[#f0f8f7]/50"
                    : "border-slate-200 hover:bg-slate-50"
                }`}
              >
                <span className="font-semibold text-slate-800">{opt}</span>
                <input
                  type="radio"
                  name="paymentMethod"
                  checked={method === opt}
                  onChange={() => setMethod(opt)}
                  className="accent-[#007a6e]"
                />
              </label>
            )
          )}
        </fieldset>

        <div className="pt-2 flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="btn-outline text-xs px-4 py-2 rounded-lg cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="btn-primary text-xs px-5 py-2 rounded-lg cursor-pointer"
          >
            {submitting
              ? "Processing..."
              : `Confirm ${formatEtb(profile.tier.annualFeeEtb)}`}
          </button>
        </div>
      </form>
    </ModalShell>
  );
}

export function EventRequestModal({
  defaultOrganization,
  onClose,
  onSubmitted,
}: {
  defaultOrganization: string;
  onClose: () => void;
  onSubmitted: (item: EventRequestItem) => void;
}) {
  const [eventName, setEventName] = useState("");
  const [proposedDate, setProposedDate] = useState("");
  const [organizationName, setOrganizationName] = useState(defaultOrganization);
  const [description, setDescription] = useState("");
  const [registrationUrl, setRegistrationUrl] = useState("");
  const [bannerName, setBannerName] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!eventName.trim() || !proposedDate || !description.trim()) {
      setError("Please provide an event name, proposed date, and description.");
      return;
    }
    setError(null);
    setSubmitting(true);
    const created = await submitMockEventRequest({
      eventName,
      proposedDate,
      organizationName,
      description,
      registrationUrl,
    });
    setSubmitting(false);
    onSubmitted(created);
  };

  return (
    <ModalShell
      title="Submit Event Creation Request"
      subtitle="Submitted to SEE administrators for approval before public listing"
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
        {error && (
          <div
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-red-700 font-medium"
          >
            {error}
          </div>
        )}

        <div>
          <label
            htmlFor="req-event-name"
            className="block font-semibold text-slate-700 mb-1"
          >
            Event Name <span className="text-red-500">*</span>
          </label>
          <input
            id="req-event-name"
            type="text"
            value={eventName}
            onChange={(e) => setEventName(e.target.value)}
            placeholder="e.g. Circular Packaging Workshop"
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-[#007a6e] focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label
              htmlFor="req-event-date"
              className="block font-semibold text-slate-700 mb-1"
            >
              Proposed Date <span className="text-red-500">*</span>
            </label>
            <input
              id="req-event-date"
              type="date"
              value={proposedDate}
              onChange={(e) => setProposedDate(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-[#007a6e] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="req-event-org"
              className="block font-semibold text-slate-700 mb-1"
            >
              Host Organization
            </label>
            <input
              id="req-event-org"
              type="text"
              value={organizationName}
              onChange={(e) => setOrganizationName(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-[#007a6e] focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="req-event-url"
            className="block font-semibold text-slate-700 mb-1"
          >
            Registration URL (Optional)
          </label>
          <input
            id="req-event-url"
            type="url"
            value={registrationUrl}
            onChange={(e) => setRegistrationUrl(e.target.value)}
            placeholder="https://..."
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-[#007a6e] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="req-event-desc"
            className="block font-semibold text-slate-700 mb-1"
          >
            Description <span className="text-red-500">*</span>
          </label>
          <textarea
            id="req-event-desc"
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Share event goals, target audience, and venue or online details..."
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-[#007a6e] focus:outline-none"
          />
        </div>

        <div>
          <span className="block font-semibold text-slate-700 mb-1">
            Event Banner Image (Optional)
          </span>
          <label className="block rounded-xl border-2 border-dashed border-[#007a6e]/30 bg-[#f0f8f7]/50 hover:bg-[#f0f8f7] p-4 text-center text-slate-600 cursor-pointer transition-colors">
            <span className="font-semibold text-[#007a6e]">
              {bannerName ? `Selected: ${bannerName}` : "Click to attach 16:9 banner image"}
            </span>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) setBannerName(file.name);
              }}
            />
          </label>
        </div>

        <div className="pt-2 flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="btn-outline text-xs px-4 py-2 rounded-lg cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="btn-primary text-xs px-5 py-2 rounded-lg cursor-pointer"
          >
            {submitting ? "Submitting..." : "Submit for Admin Approval"}
          </button>
        </div>
      </form>
    </ModalShell>
  );
}

export function PublicVerifyPreviewModal({
  profile,
  onClose,
}: {
  profile: MemberProfileBundle;
  onClose: () => void;
}) {
  return (
    <ModalShell
      title="Public Verification Preview"
      subtitle="What partners see when verifying your ID on the SEE Home page"
      onClose={onClose}
      maxWidthClass="max-w-md"
    >
      <div className="space-y-4 text-xs">
        <div className="rounded-xl border border-[#007a6e]/25 bg-[#f0f8f7] p-4 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <StatusBadge
              variant={profile.certificate.isActive ? "verified" : "pending_review"}
            />
            <span className="font-mono text-[11px] bg-white px-2 py-0.5 rounded-md border border-[#007a6e]/20 text-slate-700">
              {profile.certificate.certificateId}
            </span>
          </div>
          <div className="pt-2 border-t border-[#007a6e]/10">
            <p className="text-sm font-extrabold text-slate-900">
              {profile.organization.organizationName}
            </p>
            <p className="text-slate-600 mt-0.5">
              {profile.tier.subcategoryTitle} · {profile.location}
            </p>
            <p className="text-slate-500 mt-1">
              Valid through: <strong>{profile.certificate.expiresDate}</strong>
            </p>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="btn-primary text-xs px-5 py-2 rounded-lg cursor-pointer"
          >
            Close Preview
          </button>
        </div>
      </div>
    </ModalShell>
  );
}
