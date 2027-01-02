"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Search,
  Download,
  Building2,
  Printer,
  X,
  Paperclip,
  CheckCircle2,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  ExternalLink,
  Ban,
} from "lucide-react";
import { useAuth } from "@/components/AuthProvider";
import { ApiError } from "@/lib/api";
import {
  confirmManualPayment,
  fetchAdminApplications,
  fetchAdminUsers,
  reviewApplication,
  revokeCertificate,
  setApplicationFee,
  updateAdminUser,
} from "@/lib/admin-api";
import { ROUTES } from "@/lib/routes";
import type { BackendApplication } from "@/types/profile";
import {
  buildMemberViews,
  type AdminMemberView,
} from "../lib/admin-mappers";
import "../overview.css";
import "../applications/applications.css";
import "./members.css";

const STATUS_TABS = [
  "All",
  "Active",
  "Expiring Soon",
  "Expired",
  "Revoked",
  "Suspended",
  "Pending",
] as const;

export default function MembersDirectoryPage() {
  const router = useRouter();
  const { logout } = useAuth();

  const [members, setMembers] = useState<AdminMemberView[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [categoryFilter, setCategoryFilter] = useState<string>("All");
  const [regionFilter, setRegionFilter] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedMember, setSelectedMember] = useState<AdminMemberView | null>(
    null
  );

  const [actionBusy, setActionBusy] = useState(false);
  const [actionFeedback, setActionFeedback] = useState<string | null>(null);
  const [showRevokeBox, setShowRevokeBox] = useState(false);
  const [revokeReason, setRevokeReason] = useState("");

  const loadMembers = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [usersRes, appsRes] = await Promise.all([
        fetchAdminUsers({ role: "member" }),
        fetchAdminApplications(),
      ]);
      const rawApps: BackendApplication[] = Array.isArray(appsRes) ? appsRes : [];
      const built = buildMemberViews(usersRes, rawApps);
      setMembers(built);
      setSelectedMember((prev) =>
        prev ? built.find((m) => m.userId === prev.userId) ?? null : null
      );
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        logout();
        router.replace(ROUTES.LOGIN);
        return;
      }
      setError(
        err instanceof ApiError
          ? err.message
          : "Could not load members from the backend."
      );
    } finally {
      setLoading(false);
    }
  }, [logout, router]);

  useEffect(() => {
    let active = true;
    Promise.all([
      fetchAdminUsers({ role: "member" }),
      fetchAdminApplications(),
    ])
      .then(([usersRes, appsRes]) => {
        if (!active) return;
        const rawApps: BackendApplication[] = Array.isArray(appsRes) ? appsRes : [];
        setMembers(buildMemberViews(usersRes, rawApps));
      })
      .catch((err) => {
        if (!active) return;
        if (err instanceof ApiError && err.status === 401) {
          logout();
          router.replace(ROUTES.LOGIN);
          return;
        }
        setError(
          err instanceof ApiError
            ? err.message
            : "Could not load members from the backend."
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [logout, router]);

  const categories = useMemo(
    () => Array.from(new Set(members.map((m) => m.category))).sort(),
    [members]
  );

  const regions = useMemo(
    () => Array.from(new Set(members.map((m) => m.region))).sort(),
    [members]
  );

  const filteredMembers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return members.filter((member) => {
      const matchesStatus =
        statusFilter === "All" || member.membershipStatus === statusFilter;
      const matchesCategory =
        categoryFilter === "All" || member.category === categoryFilter;
      const matchesRegion =
        regionFilter === "All" || member.region === regionFilter;
      const matchesSearch =
        !q ||
        member.name.toLowerCase().includes(q) ||
        member.accountName.toLowerCase().includes(q) ||
        member.email.toLowerCase().includes(q) ||
        member.city.toLowerCase().includes(q) ||
        member.licenseNumber.toLowerCase().includes(q) ||
        (member.certificateNumber?.toLowerCase().includes(q) ?? false);

      return matchesStatus && matchesCategory && matchesRegion && matchesSearch;
    });
  }, [members, statusFilter, categoryFilter, regionFilter, searchQuery]);

  const getMemberStatusClass = (status: string) => {
    switch (status.toLowerCase()) {
      case "active":
        return "active-member";
      case "expiring soon":
      case "pending":
        return "expiring-soon";
      case "expired":
      case "revoked":
        return "expired-member";
      default:
        return "suspended-member";
    }
  };

  const handleToggleSuspend = async (member: AdminMemberView) => {
    setActionBusy(true);
    setActionFeedback(null);
    try {
      await updateAdminUser(member.userId, { is_active: !member.isActive });
      await loadMembers();
      setActionFeedback(
        member.isActive
          ? "Member account suspended."
          : "Member account reactivated."
      );
    } catch (err) {
      setActionFeedback(
        err instanceof ApiError
          ? err.message
          : "Failed to update member account status."
      );
    } finally {
      setActionBusy(false);
    }
  };

  const handleActivateAndMarkPaid = async (member: AdminMemberView) => {
    setActionBusy(true);
    setActionFeedback(null);
    try {
      if (!member.isActive) {
        await updateAdminUser(member.userId, { is_active: true });
      }

      if (!member.applicationId) {
        await loadMembers();
        setActionFeedback(
          "Account activated. This member has no submitted application yet to mark as paid."
        );
        return;
      }

      let pendingPaymentId = member.pendingPaymentId;
      let alreadyPaid = member.hasPaidPayment;

      if (member.applicationStatus !== "Approved") {
        const reviewedApp = await reviewApplication(member.applicationId, {
          status: "approved",
        });
        const payments = Array.isArray(reviewedApp.payments)
          ? reviewedApp.payments
          : [];
        const paid = payments.find((p) => {
          const s = p.status?.toLowerCase();
          return s === "paid" || s === "completed";
        });
        const pending = payments.find(
          (p) => p.status?.toLowerCase() === "pending"
        );
        if (paid) {
          alreadyPaid = true;
        } else if (pending) {
          pendingPaymentId = pending.id;
        }
      }

      if (!alreadyPaid) {
        if (pendingPaymentId) {
          const reference = `ADMIN-ACT-${Date.now().toString(36).toUpperCase()}`;
          await confirmManualPayment(pendingPaymentId, {
            method: "admin_activation",
            reference,
          });
        } else {
          await setApplicationFee(member.applicationId, {
            amount: 0,
            waive_immediately: true,
            note: "Activated and marked paid by administrator",
          });
        }
      }

      await loadMembers();
      setActionFeedback(
        "Member account activated, payment marked as paid, and certificate issued."
      );
    } catch (err) {
      setActionFeedback(
        err instanceof ApiError
          ? err.message
          : "Failed to activate member and mark payment as paid."
      );
    } finally {
      setActionBusy(false);
    }
  };

  const handleRevokeCertificate = async (member: AdminMemberView) => {
    if (!member.certificateId) return;
    const reason = revokeReason.trim() || "Revoked by administrator";
    setActionBusy(true);
    setActionFeedback(null);
    try {
      await revokeCertificate(member.certificateId, reason);
      setShowRevokeBox(false);
      setRevokeReason("");
      await loadMembers();
      setActionFeedback("Certificate revoked successfully.");
    } catch (err) {
      setActionFeedback(
        err instanceof ApiError
          ? err.message
          : "Failed to revoke certificate."
      );
    } finally {
      setActionBusy(false);
    }
  };

  const handleExportCsv = () => {
    const headers = [
      "User ID",
      "Name / Organization",
      "Email",
      "Category",
      "Region",
      "City",
      "Certificate Number",
      "Renewal / Expiry Date",
      "Status",
      "Annual Fee",
    ];
    const rows = filteredMembers.map((m) => [
      m.userId,
      `"${m.name.replace(/"/g, '""')}"`,
      `"${m.email}"`,
      `"${m.category}"`,
      `"${m.region}"`,
      `"${m.city}"`,
      `"${m.certificateNumber || "—"}"`,
      `"${m.renewalDate}"`,
      m.membershipStatus,
      `"${m.annualFee}"`,
    ]);
    const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "SEE_Members_Directory.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const handlePrintProfile = () => {
    document.body.classList.add("printing-dossier");
    window.print();
    document.body.classList.remove("printing-dossier");
  };

  const activeCount = members.filter(
    (m) => m.membershipStatus === "Active"
  ).length;
  const expiringCount = members.filter(
    (m) => m.membershipStatus === "Expiring Soon"
  ).length;
  const expiredOrRevokedCount = members.filter(
    (m) =>
      m.membershipStatus === "Expired" ||
      m.membershipStatus === "Revoked" ||
      m.membershipStatus === "Suspended"
  ).length;

  return (
    <div>
      <div className="dashboard-main-content">
        <header className="topbar">
          <div className="breadcrumb">
            <Link href="/admin">SEE Registry</Link>
            <span>/</span>
            <span className="breadcrumb-current">Members Directory</span>
          </div>

          <div className="topbar-actions">
            <button
              type="button"
              className="export-btn"
              onClick={() => void loadMembers()}
              disabled={loading}
            >
              <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
              Refresh
            </button>
            <button
              type="button"
              className="export-btn"
              onClick={handleExportCsv}
              disabled={filteredMembers.length === 0}
            >
              <Download size={15} /> Export CSV
            </button>
          </div>
        </header>

        <section className="hero-header">
          <div>
            <p className="cycle-eyebrow">LIVE MEMBER REGISTRY</p>
            <h1 className="hero-title">Members Directory</h1>
            <p className="hero-subtitle">
              Real member accounts from PostgreSQL, linked to their approved
              applications, certificates, and renewal dates.
            </p>
          </div>
        </section>

        {error && (
          <div
            className="panel-card"
            style={{
              marginBottom: 16,
              borderColor: "#fecaca",
              background: "#fef2f2",
              color: "#991b1b",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span>{error}</span>
            <button
              type="button"
              className="review-btn"
              onClick={() => void loadMembers()}
            >
              Retry
            </button>
          </div>
        )}

        <section className="members-summary-strip">
          <div className="member-mini-stat">
            <span className="member-mini-label">Total Member Accounts</span>
            <span className="member-mini-val tabular-nums">
              {loading ? "—" : members.length}
            </span>
          </div>
          <div className="member-mini-stat">
            <span className="member-mini-label">Active Memberships</span>
            <span
              className="member-mini-val tabular-nums"
              style={{ color: "#163149" }}
            >
              {loading ? "—" : activeCount}
            </span>
          </div>
          <div className="member-mini-stat">
            <span className="member-mini-label">Expiring (Next 30d)</span>
            <span
              className="member-mini-val tabular-nums"
              style={{ color: "#b45309" }}
            >
              {loading ? "—" : expiringCount}
            </span>
          </div>
          <div className="member-mini-stat">
            <span className="member-mini-label">Expired / Revoked / Suspended</span>
            <span
              className="member-mini-val tabular-nums"
              style={{ color: "#b91c1c" }}
            >
              {loading ? "—" : expiredOrRevokedCount}
            </span>
          </div>
        </section>

        <div className="apps-filter-bar">
          <div className="filter-tabs">
            {STATUS_TABS.map((tab) => {
              const count =
                tab === "All"
                  ? members.length
                  : members.filter((m) => m.membershipStatus === tab).length;

              return (
                <button
                  key={tab}
                  type="button"
                  className={`filter-tab-btn ${
                    statusFilter === tab ? "active" : ""
                  }`}
                  onClick={() => setStatusFilter(tab)}
                >
                  {tab}
                  <span className="tab-count tabular-nums">{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="members-toolbar">
          <div className="members-search-box">
            <Search size={16} className="members-search-icon" />
            <input
              type="text"
              className="members-search-input"
              placeholder="Search by name, email, certificate #, TIN, or city..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="members-select-group">
            <select
              className="type-select"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              aria-label="Filter by category"
            >
              <option value="All">All Categories</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>

            <select
              className="type-select"
              value={regionFilter}
              onChange={(e) => setRegionFilter(e.target.value)}
              aria-label="Filter by region"
            >
              <option value="All">All Regions</option>
              {regions.map((reg) => (
                <option key={reg} value={reg}>
                  {reg}
                </option>
              ))}
            </select>
          </div>
        </div>

        <section className="panel-card">
          <div className="table-scroll">
            <table className="apps-table">
              <thead>
                <tr>
                  <th>Member / Organization</th>
                  <th>Category</th>
                  <th>Region / City</th>
                  <th>Certificate #</th>
                  <th>Renewal / Expiry</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {loading && (
                  <tr>
                    <td
                      colSpan={7}
                      style={{ textAlign: "center", padding: "32px", color: "#64748b" }}
                    >
                      Loading live members directory...
                    </td>
                  </tr>
                )}

                {!loading &&
                  filteredMembers.map((member) => (
                    <tr key={member.userId}>
                      <td>
                        <div className="enterprise-cell">
                          <div className="enterprise-avatar">
                            {member.initials}
                          </div>
                          <div>
                            <div className="enterprise-name">{member.name}</div>
                            <div className="enterprise-sub tabular-nums">
                              {member.email}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td style={{ fontSize: 13 }}>{member.category}</td>
                      <td>
                        <div>{member.region}</div>
                        <div className="enterprise-sub">{member.city}</div>
                      </td>
                      <td className="tabular-nums" style={{ fontSize: 13 }}>
                        {member.certificateNumber || "—"}
                      </td>
                      <td className="tabular-nums">{member.renewalDate}</td>
                      <td>
                        <span
                          className={`status-pill ${getMemberStatusClass(
                            member.membershipStatus
                          )}`}
                        >
                          {member.membershipStatus}
                        </span>
                      </td>
                      <td>
                        <button
                          type="button"
                          className="review-btn"
                          onClick={() => {
                            setSelectedMember(member);
                            setActionFeedback(null);
                            setShowRevokeBox(false);
                          }}
                        >
                          Manage
                        </button>
                      </td>
                    </tr>
                  ))}

                {!loading && filteredMembers.length === 0 && (
                  <tr>
                    <td
                      colSpan={7}
                      style={{
                        textAlign: "center",
                        padding: "36px",
                        color: "#94a3b8",
                      }}
                    >
                      No members match your current search or filter criteria.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {selectedMember && (
        <div
          className="drawer-backdrop"
          onClick={() => setSelectedMember(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="review-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-top-bar no-print">
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Building2 size={18} color="#163149" />
                <strong style={{ fontSize: 15 }}>Member Registry Profile</strong>
              </div>

              <div className="drawer-actions">
                <button
                  type="button"
                  className="primary-print-btn"
                  onClick={handlePrintProfile}
                >
                  <Printer size={15} /> Print Profile
                </button>
                <button
                  type="button"
                  className="close-drawer-btn"
                  onClick={() => setSelectedMember(null)}
                  aria-label="Close drawer"
                >
                  <X size={17} />
                </button>
              </div>
            </div>

            <div className="company-hero-card">
              <div className="company-hero-left">
                <div className="company-large-avatar">
                  {selectedMember.initials}
                </div>
                <div>
                  <h2 style={{ fontSize: 19, fontWeight: 700 }}>
                    {selectedMember.name}
                  </h2>
                  <p className="enterprise-sub tabular-nums">
                    {selectedMember.email} · {selectedMember.category}
                  </p>
                </div>
              </div>

              <span
                className={`status-pill ${getMemberStatusClass(
                  selectedMember.membershipStatus
                )}`}
              >
                {selectedMember.membershipStatus}
              </span>
            </div>

            <div className="dossier-section">
              <div className="dossier-section-title">
                Membership &amp; Certificate Standing
              </div>
              <div className="info-grid-2">
                <div className="info-field">
                  <div className="info-label">Member Since</div>
                  <div className="info-val">{selectedMember.memberSince}</div>
                </div>
                <div className="info-field">
                  <div className="info-label">Expiry / Renewal Date</div>
                  <div className="info-val tabular-nums">
                    {selectedMember.renewalDate}
                  </div>
                </div>
                <div className="info-field">
                  <div className="info-label">Certificate Number</div>
                  <div className="info-val tabular-nums">
                    {selectedMember.certificateNumber || "Not issued yet"}
                  </div>
                </div>
                <div className="info-field">
                  <div className="info-label">Annual Fee &amp; Status</div>
                  <div className="info-val tabular-nums">
                    {selectedMember.annualFee} ({selectedMember.feeStatus})
                  </div>
                </div>
              </div>
            </div>

            <div className="dossier-section">
              <div className="dossier-section-title">
                Contact &amp; Organization Details
              </div>
              <div className="info-grid-2">
                <div className="info-field">
                  <div className="info-label">Account Holder / Rep</div>
                  <div className="info-val">
                    {selectedMember.representative.name} (
                    {selectedMember.representative.role})
                  </div>
                </div>
                <div className="info-field">
                  <div className="info-label">Phone &amp; Email</div>
                  <div className="info-val tabular-nums">
                    {selectedMember.phone}
                    <br />
                    <span style={{ fontWeight: 400, color: "#475569" }}>
                      {selectedMember.email}
                    </span>
                  </div>
                </div>
                <div className="info-field">
                  <div className="info-label">TIN / National ID / License</div>
                  <div className="info-val tabular-nums">
                    {selectedMember.licenseNumber}
                  </div>
                </div>
                <div className="info-field">
                  <div className="info-label">Region &amp; Address</div>
                  <div className="info-val">
                    {selectedMember.region} · {selectedMember.city} —{" "}
                    {selectedMember.address}
                  </div>
                </div>
              </div>
            </div>

            <div className="dossier-section">
              <div className="dossier-section-title">
                Social Mission &amp; Uploaded Documents
              </div>
              <div className="mission-box" style={{ marginBottom: 10 }}>
                {selectedMember.socialMission}
              </div>

              <div className="doc-chip-list">
                {selectedMember.documents.length === 0 && (
                  <div style={{ fontSize: 13, color: "#64748b" }}>
                    No documents on file.
                  </div>
                )}
                {selectedMember.documents.map((doc) => (
                  <a
                    key={doc.id}
                    href={doc.url}
                    target="_blank"
                    rel="noreferrer"
                    className="doc-chip-item"
                    style={{ textDecoration: "none", color: "inherit" }}
                  >
                    <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <Paperclip size={14} color="#163149" />
                      {doc.label}: {doc.fileName}
                    </span>
                    <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <ExternalLink size={14} color="#163149" />
                      <CheckCircle2 size={15} color="#059669" />
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <div className="decision-box no-print">
              <div className="dossier-section-title">Registry Actions</div>
              {actionFeedback && (
                <div
                  style={{
                    marginBottom: 10,
                    fontSize: 13,
                    color: "#163149",
                    fontWeight: 500,
                  }}
                >
                  {actionFeedback}
                </div>
              )}

              <div className="decision-btn-row">
                {selectedMember.applicationId &&
                  (!selectedMember.isActive || !selectedMember.hasPaidPayment) && (
                    <button
                      type="button"
                      className="approve-action-btn"
                      disabled={actionBusy}
                      onClick={() =>
                        void handleActivateAndMarkPaid(selectedMember)
                      }
                    >
                      <CheckCircle2 size={15} />{" "}
                      {actionBusy ? "Activating..." : "Activate & Mark Paid"}
                    </button>
                  )}

                <button
                  type="button"
                  className={
                    selectedMember.isActive
                      ? "reject-action-btn"
                      : "approve-action-btn"
                  }
                  disabled={actionBusy}
                  onClick={() => void handleToggleSuspend(selectedMember)}
                >
                  {selectedMember.isActive ? (
                    <>
                      <ShieldAlert size={15} /> Suspend Account
                    </>
                  ) : (
                    <>
                      <ShieldCheck size={15} /> Reactivate Account
                    </>
                  )}
                </button>

                {selectedMember.certificateId &&
                  selectedMember.certificateStatus !== "revoked" && (
                    <button
                      type="button"
                      className="return-action-btn"
                      disabled={actionBusy}
                      onClick={() => setShowRevokeBox((prev) => !prev)}
                    >
                      <Ban size={15} /> Revoke Certificate
                    </button>
                  )}
              </div>

              {showRevokeBox && (
                <div className="correction-note-box">
                  <textarea
                    className="correction-textarea"
                    placeholder="Reason for revoking certificate..."
                    value={revokeReason}
                    onChange={(e) => setRevokeReason(e.target.value)}
                  />
                  <button
                    type="button"
                    className="reject-action-btn"
                    style={{ alignSelf: "flex-end" }}
                    disabled={actionBusy}
                    onClick={() => void handleRevokeCertificate(selectedMember)}
                  >
                    Confirm Revocation
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
