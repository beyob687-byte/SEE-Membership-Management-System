"use client";

import { useEffect, useState, type FormEvent } from "react";
import { ApiError, getBackendAssetUrl } from "@/lib/api";
import { updateCurrentUser, type AuthUser } from "@/lib/auth";
import { formatDetailLabel, formatProfileDate } from "@/lib/profile";
import type { MemberDashboardData } from "@/types/profile";

interface ProfileSettingsTabProps {
  data: MemberDashboardData;
  onUserUpdated: (user: AuthUser) => void;
}

export default function ProfileSettingsTab({
  data,
  onUserUpdated,
}: ProfileSettingsTabProps) {
  const { user, applications } = data;
  const allDocuments = applications.flatMap((app) => app.documents ?? []);

  // Name update state
  const [fullName, setFullName] = useState(user.full_name || "");
  const [savingName, setSavingName] = useState(false);
  const [nameFeedback, setNameFeedback] = useState<string | null>(null);
  const [nameError, setNameError] = useState<string | null>(null);

  // Password change state
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [savingPassword, setSavingPassword] = useState(false);
  const [passwordFeedback, setPasswordFeedback] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);

  useEffect(() => {
    setFullName(user.full_name || "");
  }, [user.full_name]);

  const handleSaveName = async (e: FormEvent) => {
    e.preventDefault();
    setNameFeedback(null);
    setNameError(null);

    const trimmed = fullName.trim();
    if (trimmed.length < 2) {
      setNameError("Full name must be at least 2 characters.");
      return;
    }

    setSavingName(true);
    try {
      const updated = await updateCurrentUser({ full_name: trimmed });
      onUserUpdated(updated);
      setNameFeedback("Your display name has been updated.");
    } catch (err) {
      setNameError(
        err instanceof ApiError
          ? err.message
          : "Could not update your profile. Please try again."
      );
    } finally {
      setSavingName(false);
    }
  };

  const handleChangePassword = async (e: FormEvent) => {
    e.preventDefault();
    setPasswordFeedback(null);
    setPasswordError(null);

    if (!currentPassword) {
      setPasswordError("Please enter your current password.");
      return;
    }
    if (newPassword.length < 6) {
      setPasswordError("New password must be at least 6 characters.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError("New password and confirmation do not match.");
      return;
    }

    setSavingPassword(true);
    try {
      const updated = await updateCurrentUser({
        currentPassword,
        newPassword,
      });
      onUserUpdated(updated);
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setPasswordFeedback("Your password has been updated successfully.");
    } catch (err) {
      setPasswordError(
        err instanceof ApiError
          ? err.message
          : "Could not change password. Please check your current password and try again."
      );
    } finally {
      setSavingPassword(false);
    }
  };

  return (
    <div className="benefit-panel-enter space-y-6">
      {/* Account Profile Details (PATCH /auth/me -> full_name) */}
      <section className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs">
        <div className="pb-4 border-b border-slate-100">
          <h2 className="text-base font-bold text-slate-900">
            Account Profile
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Update your account display name and view your portal account
            details.
          </p>
        </div>

        <form onSubmit={handleSaveName} className="mt-5 space-y-4">
          {nameFeedback && (
            <div
              role="status"
              aria-live="polite"
              className="rounded-xl border border-[#007a6e]/25 bg-[#f0f8f7] px-4 py-3 text-xs font-semibold text-[#007a6e]"
            >
              {nameFeedback}
            </div>
          )}

          {nameError && (
            <div
              role="alert"
              className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-800"
            >
              {nameError}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label
                htmlFor="settings-full-name"
                className="block font-semibold text-slate-700 mb-1.5"
              >
                Full Name
              </label>
              <input
                id="settings-full-name"
                type="text"
                required
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  if (nameError) setNameError(null);
                  if (nameFeedback) setNameFeedback(null);
                }}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#007a6e] focus:ring-2 focus:ring-[#007a6e]/15 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="settings-email"
                className="block font-semibold text-slate-700 mb-1.5"
              >
                Email Address
              </label>
              <input
                id="settings-email"
                type="email"
                value={user.email}
                readOnly
                disabled
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-500 cursor-not-allowed"
              />
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50/80 border border-slate-100">
              <span className="text-slate-500 block">Account Role</span>
              <strong className="text-sm text-slate-900 mt-0.5 block capitalize">
                {user.role}
              </strong>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50/80 border border-slate-100">
              <span className="text-slate-500 block">Member Since</span>
              <strong className="text-sm text-slate-900 mt-0.5 block">
                {formatProfileDate(user.created_at)}
              </strong>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={savingName}
              className="btn-primary text-xs px-5 py-2.5 rounded-[10px] cursor-pointer disabled:opacity-60"
            >
              {savingName ? "Saving..." : "Save Profile Name"}
            </button>
          </div>
        </form>
      </section>

      {/* Change Password (PATCH /auth/me -> currentPassword, newPassword) */}
      <section className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs">
        <div className="pb-4 border-b border-slate-100">
          <h2 className="text-base font-bold text-slate-900">
            Change Password
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Choose a strong password of at least 6 characters to protect your
            account.
          </p>
        </div>

        <form onSubmit={handleChangePassword} className="mt-5 space-y-4">
          {passwordFeedback && (
            <div
              role="status"
              aria-live="polite"
              className="rounded-xl border border-[#007a6e]/25 bg-[#f0f8f7] px-4 py-3 text-xs font-semibold text-[#007a6e]"
            >
              {passwordFeedback}
            </div>
          )}

          {passwordError && (
            <div
              role="alert"
              className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-800"
            >
              {passwordError}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div>
              <label
                htmlFor="settings-current-password"
                className="block font-semibold text-slate-700 mb-1.5"
              >
                Current Password
              </label>
              <input
                id="settings-current-password"
                type="password"
                autoComplete="current-password"
                required
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#007a6e] focus:ring-2 focus:ring-[#007a6e]/15 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="settings-new-password"
                className="block font-semibold text-slate-700 mb-1.5"
              >
                New Password
              </label>
              <input
                id="settings-new-password"
                type="password"
                autoComplete="new-password"
                required
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#007a6e] focus:ring-2 focus:ring-[#007a6e]/15 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="settings-confirm-password"
                className="block font-semibold text-slate-700 mb-1.5"
              >
                Confirm New Password
              </label>
              <input
                id="settings-confirm-password"
                type="password"
                autoComplete="new-password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#007a6e] focus:ring-2 focus:ring-[#007a6e]/15 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={savingPassword}
              className="btn-primary text-xs px-5 py-2.5 rounded-[10px] cursor-pointer disabled:opacity-60"
            >
              {savingPassword ? "Updating..." : "Update Password"}
            </button>
          </div>
        </form>
      </section>

      {/* Submitted Compliance Documents */}
      <section className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs">
        <div className="pb-4 border-b border-slate-100">
          <h2 className="text-base font-bold text-slate-900">
            Uploaded Application Documents
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Files uploaded with your membership applications.
          </p>
        </div>

        {allDocuments.length === 0 ? (
          <p className="mt-4 text-xs text-slate-500">
            No supporting documents uploaded yet.
          </p>
        ) : (
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            {allDocuments.map((doc) => {
              const url = getBackendAssetUrl(doc.storage_path);
              const label = formatDetailLabel(
                doc.document_type || doc.doc_type || doc.field_name || "Document"
              );
              const name =
                doc.file_name ||
                doc.original_name ||
                doc.storage_path.split("/").pop() ||
                "Document";

              return (
                <div
                  key={doc.id}
                  className="p-4 rounded-xl border border-slate-200/80 bg-slate-50/50 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <span className="font-bold text-slate-900 block">
                      {label}
                    </span>
                    <span className="text-slate-600 block truncate mt-0.5 font-mono text-[11px]">
                      {name}
                    </span>
                    {(doc.uploaded_at || doc.created_at) && (
                      <span className="text-[11px] text-slate-400 block mt-0.5">
                        Uploaded{" "}
                        {formatProfileDate(doc.uploaded_at || doc.created_at)}
                      </span>
                    )}
                  </div>

                  {url && (
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline text-xs px-3 py-1.5 rounded-lg shrink-0"
                    >
                      Open
                    </a>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
