"use client";

import { useState, type FormEvent } from "react";
import { CONTACT_CATEGORIES, contactInquirySchema } from "../lib/contact-schema";

const MAX_ATTACHMENT_SIZE = 5 * 1024 * 1024;
const ALLOWED_ATTACHMENT_TYPES = ["application/pdf", "image/jpeg", "image/png", "image/webp"];

type FormStatus = { type: "info" | "error"; message: string } | null;

export default function ContactForm() {
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<FormStatus>(null);
  const [attachmentName, setAttachmentName] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus(null);
    const form = event.currentTarget;
    const formData = new FormData(form);
    const values = {
      fullName: String(formData.get("fullName") ?? ""),
      email: String(formData.get("email") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      category: String(formData.get("category") ?? ""),
      applicationId: String(formData.get("applicationId") ?? ""),
      message: String(formData.get("message") ?? ""),
      consent: formData.get("consent") === "on",
    };

    const validation = contactInquirySchema.safeParse(values);
    if (!validation.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of validation.error.issues) {
        const field = String(issue.path[0] ?? "");
        if (field && !nextErrors[field]) nextErrors[field] = issue.message.trim();
      }
      setFieldErrors(nextErrors);
      const firstInvalid = Object.keys(nextErrors)[0];
      requestAnimationFrame(() => document.getElementById(`contact-${firstInvalid}`)?.focus());
      return;
    }

    const attachment = formData.get("attachment");
    if (attachment instanceof File && attachment.name) {
      if (attachment.size > MAX_ATTACHMENT_SIZE) {
        setFieldErrors({ attachment: "Choose a file smaller than 5 MB." });
        document.getElementById("contact-attachment")?.focus();
        return;
      }
      const extension = attachment.name.split(".").pop()?.toLowerCase();
      const allowedByExtension = ["pdf", "jpg", "jpeg", "png", "webp"].includes(extension ?? "");
      if ((attachment.type && !ALLOWED_ATTACHMENT_TYPES.includes(attachment.type)) || (!attachment.type && !allowedByExtension)) {
        setFieldErrors({ attachment: "Choose a PDF, JPG, PNG, or WebP file." });
        document.getElementById("contact-attachment")?.focus();
        return;
      }
    }

    setFieldErrors({});
    setStatus({
      type: "info",
      message: "Your details are valid, but online message delivery is not connected yet. Your inquiry has not been sent. Please use the verified email link below and copy your message into the email. If you selected a file, attach it to that email yourself.",
    });
  };

  const errorFor = (field: string) => fieldErrors[field];
  const clearFieldError = (field: string) => {
    setFieldErrors((current) => current[field] ? { ...current, [field]: "" } : current);
    setStatus(null);
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-fullName" className="mb-1.5 block text-sm font-semibold text-slate-700">
            Full name <span className="text-rose-600" aria-hidden="true">*</span>
          </label>
          <input
            id="contact-fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            maxLength={120}
            onChange={() => clearFieldError("fullName")}
            aria-invalid={Boolean(errorFor("fullName"))}
            aria-describedby={errorFor("fullName") ? "contact-fullName-error" : undefined}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-[#007a6e] focus:ring-2 focus:ring-[#007a6e]/15"
            placeholder="Your full name"
          />
          {errorFor("fullName") && <p id="contact-fullName-error" className="mt-1.5 text-xs font-medium text-rose-700">{errorFor("fullName")}</p>}
        </div>

        <div>
          <label htmlFor="contact-email" className="mb-1.5 block text-sm font-semibold text-slate-700">
            Email address <span className="text-rose-600" aria-hidden="true">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            onChange={() => clearFieldError("email")}
            aria-invalid={Boolean(errorFor("email"))}
            aria-describedby={errorFor("email") ? "contact-email-error" : undefined}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-[#007a6e] focus:ring-2 focus:ring-[#007a6e]/15"
            placeholder="you@example.com"
          />
          {errorFor("email") && <p id="contact-email-error" className="mt-1.5 text-xs font-medium text-rose-700">{errorFor("email")}</p>}
        </div>

        <div>
          <label htmlFor="contact-phone" className="mb-1.5 block text-sm font-semibold text-slate-700">Phone number <span className="font-normal text-slate-500">(optional)</span></label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            maxLength={40}
            onChange={() => clearFieldError("phone")}
            aria-invalid={Boolean(errorFor("phone"))}
            aria-describedby={errorFor("phone") ? "contact-phone-error" : undefined}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-[#007a6e] focus:ring-2 focus:ring-[#007a6e]/15"
            placeholder="+251 …"
          />
          {errorFor("phone") && <p id="contact-phone-error" className="mt-1.5 text-xs font-medium text-rose-700">{errorFor("phone")}</p>}
        </div>

        <div>
          <label htmlFor="contact-category" className="mb-1.5 block text-sm font-semibold text-slate-700">
            Subject / inquiry category <span className="text-rose-600" aria-hidden="true">*</span>
          </label>
          <select
            id="contact-category"
            name="category"
            required
            defaultValue=""
            onChange={() => clearFieldError("category")}
            aria-invalid={Boolean(errorFor("category"))}
            aria-describedby={errorFor("category") ? "contact-category-error" : undefined}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-[#007a6e] focus:ring-2 focus:ring-[#007a6e]/15"
          >
            <option value="" disabled>Select a topic</option>
            {CONTACT_CATEGORIES.map((category) => <option key={category}>{category}</option>)}
          </select>
          {errorFor("category") && <p id="contact-category-error" className="mt-1.5 text-xs font-medium text-rose-700">{errorFor("category")}</p>}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="contact-applicationId" className="mb-1.5 block text-sm font-semibold text-slate-700">Membership or application ID <span className="font-normal text-slate-500">(optional)</span></label>
          <input
            id="contact-applicationId"
            name="applicationId"
            type="text"
            maxLength={80}
            onChange={() => clearFieldError("applicationId")}
            aria-invalid={Boolean(errorFor("applicationId"))}
            aria-describedby={errorFor("applicationId") ? "contact-applicationId-error" : undefined}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-[#007a6e] focus:ring-2 focus:ring-[#007a6e]/15"
            placeholder="Include this if your message is about an existing application"
          />
          {errorFor("applicationId") && <p id="contact-applicationId-error" className="mt-1.5 text-xs font-medium text-rose-700">{errorFor("applicationId")}</p>}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="contact-message" className="mb-1.5 block text-sm font-semibold text-slate-700">
            Message <span className="text-rose-600" aria-hidden="true">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={6}
            required
            minLength={10}
            maxLength={5000}
            onChange={() => clearFieldError("message")}
            aria-invalid={Boolean(errorFor("message"))}
            aria-describedby={errorFor("message") ? "contact-message-error" : undefined}
            className="w-full resize-y rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm leading-relaxed text-slate-900 outline-none transition focus:border-[#007a6e] focus:ring-2 focus:ring-[#007a6e]/15"
            placeholder="Tell us how we can help. Please avoid sending passwords or full payment card details."
          />
          {errorFor("message") && <p id="contact-message-error" className="mt-1.5 text-xs font-medium text-rose-700">{errorFor("message")}</p>}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="contact-attachment" className="mb-1.5 block text-sm font-semibold text-slate-700">Attachment <span className="font-normal text-slate-500">(optional)</span></label>
          <input
            id="contact-attachment"
            name="attachment"
            type="file"
            accept=".pdf,.jpg,.jpeg,.png,.webp,application/pdf,image/jpeg,image/png,image/webp"
            aria-invalid={Boolean(errorFor("attachment"))}
            aria-describedby={`contact-attachment-help${errorFor("attachment") ? " contact-attachment-error" : ""}`}
            onChange={(event) => {
              const file = event.target.files?.[0];
              setAttachmentName(file?.name ?? "");
              setFieldErrors((current) => ({ ...current, attachment: "" }));
              if (file && file.size > MAX_ATTACHMENT_SIZE) {
                setFieldErrors((current) => ({ ...current, attachment: "Choose a file smaller than 5 MB." }));
              } else if (file && ((file.type && !ALLOWED_ATTACHMENT_TYPES.includes(file.type)) || (!file.type && !["pdf", "jpg", "jpeg", "png", "webp"].includes(file.name.split(".").pop()?.toLowerCase() ?? "")))) {
                setFieldErrors((current) => ({ ...current, attachment: "Choose a PDF, JPG, PNG, or WebP file." }));
              }
            }}
            className="block w-full rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-700 file:mr-4 file:rounded-lg file:border-0 file:bg-[#f0f8f7] file:px-3 file:py-2 file:text-xs file:font-semibold file:text-[#007a6e] hover:border-[#007a6e]/50"
          />
          <p id="contact-attachment-help" className="mt-1.5 text-xs leading-relaxed text-slate-500">
            PDF, JPG, PNG, or WebP, up to 5 MB. For receipts, hide full card or bank details before attaching.
          </p>
          {attachmentName && !errorFor("attachment") && <p className="mt-1 text-xs text-slate-600">Selected: {attachmentName}</p>}
          {errorFor("attachment") && <p id="contact-attachment-error" role="alert" className="mt-1.5 text-xs font-medium text-rose-700">{errorFor("attachment")}</p>}
        </div>
      </div>

      <div className="flex items-start gap-3 rounded-xl bg-slate-50 p-4">
        <input
          id="contact-consent"
          name="consent"
          type="checkbox"
          required
          aria-invalid={Boolean(errorFor("consent"))}
          aria-describedby={errorFor("consent") ? "contact-consent-error" : "contact-privacy-note"}
          onChange={() => clearFieldError("consent")}
          className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-[#007a6e] focus:ring-[#007a6e]"
        />
        <div>
          <label htmlFor="contact-consent" className="text-sm leading-relaxed text-slate-700">
            I agree that SEE may use the information above to review and respond to my inquiry.
          </label>
          <p id="contact-privacy-note" className="mt-1 text-xs leading-relaxed text-slate-500">
            Please share only information relevant to your request. Never send passwords, card PINs, or full payment card details.
          </p>
          {errorFor("consent") && <p id="contact-consent-error" className="mt-1.5 text-xs font-medium text-rose-700">{errorFor("consent")}</p>}
        </div>
      </div>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {status && (
        <div
          role={status.type === "error" ? "alert" : "status"}
          aria-live={status.type === "error" ? "assertive" : "polite"}
          className={`rounded-xl border px-4 py-3 text-sm leading-relaxed ${status.type === "info" ? "border-sky-200 bg-sky-50 text-sky-950" : "border-rose-200 bg-rose-50 text-rose-800"}`}
        >
          {status.message}
        </div>
      )}

      <div className="flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-slate-500"><span className="text-rose-600">*</span> Required fields</p>
        <button
          type="submit"
          className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#007a6e] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#006359] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007a6e] focus-visible:ring-offset-2 sm:w-auto"
        >
          Send Message
        </button>
      </div>
    </form>
  );
}
