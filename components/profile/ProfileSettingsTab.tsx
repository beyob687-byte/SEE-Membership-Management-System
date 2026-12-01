"use client";

import { useState, type FormEvent } from "react";
import type {
  MemberContactInfo,
  MemberOrganizationInfo,
  MemberProfileBundle,
} from "@/types/profile";
import { saveMockProfileDetails } from "@/lib/profile";
import StatusBadge from "./StatusBadge";

interface ProfileSettingsTabProps {
  profile: MemberProfileBundle;
  onUpdateContact: (contact: MemberContactInfo) => void;
  onUpdateOrganization: (org: MemberOrganizationInfo) => void;
  onReplaceDocument: (docId: string, fileName: string) => void;
}

export default function ProfileSettingsTab({
  profile,
  onUpdateContact,
  onUpdateOrganization,
  onReplaceDocument,
}: ProfileSettingsTabProps) {
  const [editingContact, setEditingContact] = useState(false);
  const [contactDraft, setContactDraft] = useState<MemberContactInfo>(
    profile.contact
  );
  const [savingContact, setSavingContact] = useState(false);

  const [editingOrg, setEditingOrg] = useState(false);
  const [orgDraft, setOrgDraft] = useState<MemberOrganizationInfo>(
    profile.organization
  );
  const [savingOrg, setSavingOrg] = useState(false);

  const [feedback, setFeedback] = useState<string | null>(null);

  const handleToggleContactEdit = () => {
    setContactDraft(profile.contact);
    setEditingContact((prev) => !prev);
  };

  const handleSaveContact = async (e: FormEvent) => {
    e.preventDefault();
    setSavingContact(true);
    await saveMockProfileDetails({ contact: contactDraft });
    onUpdateContact(contactDraft);
    setSavingContact(false);
    setEditingContact(false);
    setFeedback("Personal contact information updated.");
    setTimeout(() => setFeedback(null), 3000);
  };

  const handleToggleOrgEdit = () => {
    setOrgDraft(profile.organization);
    setEditingOrg((prev) => !prev);
  };

  const handleSaveOrg = async (e: FormEvent) => {
    e.preventDefault();
    setSavingOrg(true);
    await saveMockProfileDetails({ organization: orgDraft });
    onUpdateOrganization(orgDraft);
    setSavingOrg(false);
    setEditingOrg(false);
    setFeedback("Organization details updated.");
    setTimeout(() => setFeedback(null), 3000);
  };

  const contactFields: {
    key: keyof MemberContactInfo;
    label: string;
    type?: string;
  }[] = [
    { key: "fullName", label: "Full Name" },
    { key: "email", label: "Email Address", type: "email" },
    { key: "phone", label: "Phone Number" },
    { key: "nationalId", label: "National ID / Fayda" },
  ];

  const orgFields: { key: keyof MemberOrganizationInfo; label: string }[] = [
    { key: "organizationName", label: "Company / Organization Name" },
    { key: "legalStatus", label: "Legal Status" },
    { key: "sector", label: "Primary Sector" },
    { key: "yearEstablished", label: "Year Established" },
    { key: "address", label: "Address" },
    { key: "website", label: "Website / Social Link" },
  ];

  return (
    <div className="benefit-panel-enter space-y-6">
      {feedback && (
        <div
          role="status"
          aria-live="polite"
          className="rounded-xl border border-[#007a6e]/25 bg-[#f0f8f7] px-4 py-3 text-xs font-semibold text-[#007a6e]"
        >
          {feedback}
        </div>
      )}

      {/* Personal & Contact Information */}
      <section className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Personal &amp; Contact Information
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Keep your primary SEE representative contact details up to date.
            </p>
          </div>
          <button
            type="button"
            onClick={handleToggleContactEdit}
            className="btn-outline text-xs px-3.5 py-1.5 rounded-lg cursor-pointer"
          >
            {editingContact ? "Cancel" : "Edit Info"}
          </button>
        </div>

        <form onSubmit={handleSaveContact}>
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            {contactFields.map((field) =>
              editingContact ? (
                <div key={field.key}>
                  <label
                    htmlFor={`contact-${field.key}`}
                    className="block font-semibold text-slate-700 mb-1.5"
                  >
                    {field.label}
                  </label>
                  <input
                    id={`contact-${field.key}`}
                    type={field.type || "text"}
                    value={contactDraft[field.key]}
                    onChange={(e) =>
                      setContactDraft((prev) => ({
                        ...prev,
                        [field.key]: e.target.value,
                      }))
                    }
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#007a6e] focus:ring-2 focus:ring-[#007a6e]/15 focus:outline-none"
                  />
                </div>
              ) : (
                <div
                  key={field.key}
                  className="p-3.5 rounded-xl bg-slate-50/80 border border-slate-100"
                >
                  <span className="text-slate-500 block">{field.label}</span>
                  <strong className="text-sm text-slate-900 mt-0.5 block break-words">
                    {profile.contact[field.key] || "—"}
                  </strong>
                </div>
              )
            )}
          </div>

          {editingContact && (
            <div className="mt-5 flex justify-end">
              <button
                type="submit"
                disabled={savingContact}
                className="btn-primary text-xs px-5 py-2.5 rounded-[10px] cursor-pointer"
              >
                {savingContact ? "Saving..." : "Save Contact Info"}
              </button>
            </div>
          )}
        </form>
      </section>

      {/* Organization Details */}
      <section className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Organization Details
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Registered enterprise profile details shown on your membership record.
            </p>
          </div>
          <button
            type="button"
            onClick={handleToggleOrgEdit}
            className="btn-outline text-xs px-3.5 py-1.5 rounded-lg cursor-pointer"
          >
            {editingOrg ? "Cancel" : "Edit Organization"}
          </button>
        </div>

        <form onSubmit={handleSaveOrg}>
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            {orgFields.map((field) =>
              editingOrg ? (
                <div key={field.key}>
                  <label
                    htmlFor={`org-${field.key}`}
                    className="block font-semibold text-slate-700 mb-1.5"
                  >
                    {field.label}
                  </label>
                  <input
                    id={`org-${field.key}`}
                    type="text"
                    value={orgDraft[field.key]}
                    onChange={(e) =>
                      setOrgDraft((prev) => ({
                        ...prev,
                        [field.key]: e.target.value,
                      }))
                    }
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#007a6e] focus:ring-2 focus:ring-[#007a6e]/15 focus:outline-none"
                  />
                </div>
              ) : (
                <div
                  key={field.key}
                  className="p-3.5 rounded-xl bg-slate-50/80 border border-slate-100"
                >
                  <span className="text-slate-500 block">{field.label}</span>
                  <strong className="text-sm text-slate-900 mt-0.5 block break-words">
                    {profile.organization[field.key] || "—"}
                  </strong>
                </div>
              )
            )}
          </div>

          {editingOrg && (
            <div className="mt-5 flex justify-end">
              <button
                type="submit"
                disabled={savingOrg}
                className="btn-primary text-xs px-5 py-2.5 rounded-[10px] cursor-pointer"
              >
                {savingOrg ? "Saving..." : "Save Organization Details"}
              </button>
            </div>
          )}
        </form>
      </section>

      {/* Verification Documents Vault */}
      <section className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs">
        <div className="pb-4 border-b border-slate-100">
          <h2 className="text-base font-bold text-slate-900">
            Compliance &amp; Verification Documents
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Documents submitted with your registration application.
          </p>
        </div>

        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          {profile.documents.map((doc) => (
            <div
              key={doc.id}
              className="p-4 rounded-xl border border-slate-200/80 bg-slate-50/50 flex flex-col justify-between gap-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <span className="font-bold text-slate-900 block">
                    {doc.label}
                  </span>
                  <span className="text-slate-600 block truncate mt-0.5 font-mono text-[11px]">
                    {doc.fileName}
                  </span>
                  <span className="text-[11px] text-slate-400 block mt-0.5">
                    Updated {doc.uploadedAt}
                  </span>
                </div>
                <StatusBadge variant={doc.status} />
              </div>

              <label className="inline-flex items-center justify-center btn-outline text-xs px-3 py-1.5 rounded-lg cursor-pointer self-start">
                Replace File
                <input
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  className="hidden"
                  onChange={(e) => {
                    const selected = e.target.files?.[0];
                    if (selected) {
                      onReplaceDocument(doc.id, selected.name);
                      setFeedback(
                        `Uploaded "${selected.name}" for review.`
                      );
                      setTimeout(() => setFeedback(null), 3000);
                    }
                  }}
                />
              </label>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
