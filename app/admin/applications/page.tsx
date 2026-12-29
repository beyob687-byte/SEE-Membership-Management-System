"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Building2,
  Printer,
  X,
  Paperclip,
  CheckCircle2,
  XCircle,
  Check,
  RefreshCw,
  ExternalLink,
  Search,
} from "lucide-react";
import { useAuth } from "@/components/AuthProvider";
import { ApiError } from "@/lib/api";
import {
  fetchAdminApplications,
  reviewApplication,
  setApplicationFee,
} from "@/lib/admin-api";
import { ROUTES } from "@/lib/routes";
import type { BackendApplication } from "@/types/profile";
import {
  mapApplicationToView,
  type AdminApplicationView,
} from "../lib/admin-mappers";
import "../overview.css";
import "./applications.css";

const STATUS_TABS = ["All", "Pending", "Approved", "Rejected"] as const;

export default function AllApplicationsPage() {
  const router = useRouter();
  const { logout } = useAuth();

  const [applications, setApplications] = useState<AdminApplicationView[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [typeFilter, setTypeFilter] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const [selectedApp, setSelectedApp] = useState<AdminApplicationView | null>(
    null
  );
  const [showRejectInput, setShowRejectInput] = useState(false);
  const [rejectionReason, setRejectionReason] = useState("");
  const [customFeeAmount, setCustomFeeAmount] = useState("");
  const [waiveImmediately, setWaiveImmediately] = useState(false);
  const [feeNote, setFeeNote] = useState("");

  const [actionBusy, setActionBusy] = useState(false);
  const [actionFeedback, setActionFeedback] = useState<string | null>(null);

  const loadApplications = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchAdminApplications();
      const raw: BackendApplication[] = Array.isArray(data) ? data : [];
      const mapped = raw.map(mapApplicationToView);
      setApplications(mapped);
      setSelectedApp((prev) =>
        prev ? mapped.find((m) => m.id === prev.id) ?? null : null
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
          : "Could not load applications from the backend."
      );
    } finally {
      setLoading(false);
    }
  }, [logout, router]);

  useEffect(() => {
    let active = true;
    fetchAdminApplications()
      .then((data) => {
        if (!active) return;
        const raw: BackendApplication[] = Array.isArray(data) ? data : [];
        setApplications(raw.map(mapApplicationToView));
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
            : "Could not load applications from the backend."
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [logout, router]);

  const filteredApps = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return applications.filter((app) => {
      const matchesStatus =
        statusFilter === "All" || app.appStatus === statusFilter;
      const matchesType = typeFilter === "All" || app.type === typeFilter;
      const matchesSearch =
        !q ||
        app.name.toLowerCase().includes(q) ||
        app.applicantName.toLowerCase().includes(q) ||
        app.representative.email.toLowerCase().includes(q) ||
        app.category.toLowerCase().includes(q) ||
        app.id.toLowerCase().includes(q);
      return matchesStatus && matchesType && matchesSearch;
    });
  }, [applications, statusFilter, typeFilter, searchQuery]);

  const getStatusClass = (status: string) => {
    const normalized = status.toLowerCase();
    if (normalized === "paid" || normalized === "approved") return "approved";
    if (normalized === "rejected" || normalized === "failed") return "returned";
    return "pending";
  };

  const handleReview = async (
    id: string,
    decision: "approved" | "rejected",
    reason?: string
  ) => {
    setActionBusy(true);
    setActionFeedback(null);
    try {
      const updated = await reviewApplication(id, {
        status: decision,
        ...(decision === "rejected" && reason?.trim()
          ? { rejection_reason: reason.trim() }
          : {}),
      });
      const mapped = mapApplicationToView(updated);
      setApplications((prev) =>
        prev.map((item) => (item.id === id ? mapped : item))
      );
      setSelectedApp(mapped);
      setShowRejectInput(false);
      setRejectionReason("");
      setActionFeedback(
        `Application ${decision === "approved" ? "approved" : "rejected"} successfully.`
      );
    } catch (err) {
      setActionFeedback(
        err instanceof ApiError
          ? err.message
          : "Failed to update application status."
      );
    } finally {
      setActionBusy(false);
    }
  };

  const handleSetCustomFee = async (id: string) => {
    const amountNum = waiveImmediately ? 0 : Number(customFeeAmount);
    if (!Number.isFinite(amountNum) || amountNum < 0) {
      setActionFeedback("Please enter a valid non-negative ETB amount.");
      return;
    }

    setActionBusy(true);
    setActionFeedback(null);
    try {
      await setApplicationFee(id, {
        amount: amountNum,
        waive_immediately: waiveImmediately,
        ...(feeNote.trim() ? { note: feeNote.trim() } : {}),
      });
      await loadApplications();
      setCustomFeeAmount("");
      setFeeNote("");
      setWaiveImmediately(false);
      setActionFeedback("Fee / waiver recorded successfully.");
    } catch (err) {
      setActionFeedback(
        err instanceof ApiError ? err.message : "Failed to set application fee."
      );
    } finally {
      setActionBusy(false);
    }
  };

  const handlePrintDossier = () => {
    document.body.classList.add("printing-dossier");
    window.print();
    document.body.classList.remove("printing-dossier");
  };

  return (
    <div>
      <div className="dashboard-main-content">
        <header className="topbar">
          <div className="breadcrumb">
            <Link href="/admin">SEE Registry</Link>
            <span>/</span>
            <span className="breadcrumb-current">All Applications</span>
          </div>

          <div className="topbar-actions">
            <button
              type="button"
              className="export-btn"
              onClick={() => void loadApplications()}
              disabled={loading}
            >
              <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
              Refresh
            </button>
            <Link href="/admin" className="table-header-link">
              <ArrowLeft size={15} /> Back to Dashboard
            </Link>
          </div>
        </header>

        <section className="hero-header">
          <div>
            <p className="cycle-eyebrow">MEMBERSHIP &amp; RENEWAL QUEUE</p>
            <h1 className="hero-title">All Applications</h1>
            <p className="hero-subtitle">
              Review live membership submissions, uploaded verification documents,
              and approval decisions.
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
              onClick={() => void loadApplications()}
            >
              Retry
            </button>
          </div>
        )}

        <div className="apps-filter-bar">
          <div className="filter-tabs">
            {STATUS_TABS.map((tab) => {
              const count =
                tab === "All"
                  ? applications.length
                  : applications.filter((a) => a.appStatus === tab).length;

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

          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
            <div style={{ position: "relative" }}>
              <Search
                size={15}
                style={{
                  position: "absolute",
                  left: 10,
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "#64748b",
                }}
              />
              <input
                type="search"
                className="type-select"
                style={{ paddingLeft: 32, minWidth: 220 }}
                placeholder="Search name, email, category..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <select
              className="type-select"
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              aria-label="Filter by application type"
            >
              <option value="All">All Types (New &amp; Renewal)</option>
              <option value="New">New Registrations Only</option>
              <option value="Renewal">Annual Renewals Only</option>
            </select>
          </div>
        </div>

        <section className="panel-card">
          <div className="table-scroll">
            <table className="apps-table">
              <thead>
                <tr>
                  <th>Applicant / Enterprise</th>
                  <th>Category</th>
                  <th>Type</th>
                  <th>Submitted</th>
                  <th>Payment</th>
                  <th>Application Status</th>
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
                      Loading live applications...
                    </td>
                  </tr>
                )}

                {!loading &&
                  filteredApps.map((app) => (
                    <tr key={app.id}>
                      <td>
                        <div className="enterprise-cell">
                          <div className="enterprise-avatar">{app.initials}</div>
                          <div>
                            <div className="enterprise-name">{app.name}</div>
                            <div className="enterprise-sub tabular-nums">
                              {app.representative.email} · {app.city}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td style={{ fontSize: 13 }}>{app.category}</td>
                      <td>{app.type}</td>
                      <td>{app.submitted}</td>
                      <td>
                        <span
                          className={`status-pill ${getStatusClass(
                            app.paymentStatus
                          )}`}
                        >
                          {app.paymentStatus}
                        </span>
                      </td>
                      <td>
                        <span
                          className={`status-pill ${getStatusClass(
                            app.appStatus
                          )}`}
                        >
                          {app.appStatus}
                        </span>
                      </td>
                      <td>
                        <button
                          type="button"
                          className="review-btn"
                          onClick={() => {
                            setSelectedApp(app);
                            setShowRejectInput(false);
                            setActionFeedback(null);
                          }}
                        >
                          Review
                        </button>
                      </td>
                    </tr>
                  ))}

                {!loading && filteredApps.length === 0 && (
                  <tr>
                    <td
                      colSpan={7}
                      style={{
                        textAlign: "center",
                        padding: "32px",
                        color: "#94a3b8",
                      }}
                    >
                      No applications match the selected filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {selectedApp && (
        <div
          className="drawer-backdrop"
          onClick={() => setSelectedApp(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="review-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-top-bar no-print">
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Building2 size={18} color="#163149" />
                <strong style={{ fontSize: 15 }}>Application Dossier</strong>
              </div>

              <div className="drawer-actions">
                <button
                  type="button"
                  className="primary-print-btn"
                  onClick={handlePrintDossier}
                >
                  <Printer size={15} /> Print Profile
                </button>
                <button
                  type="button"
                  className="close-drawer-btn"
                  onClick={() => setSelectedApp(null)}
                  aria-label="Close drawer"
                >
                  <X size={17} />
                </button>
              </div>
            </div>

            <div className="company-hero-card">
              <div className="company-hero-left">
                <div className="company-large-avatar">
                  {selectedApp.initials}
                </div>
                <div>
                  <h2 style={{ fontSize: 19, fontWeight: 700 }}>
                    {selectedApp.name}
                  </h2>
                  <p className="enterprise-sub tabular-nums">
                    {selectedApp.category} · {selectedApp.submitted}
                  </p>
                </div>
              </div>

              <span
                className={`status-pill ${getStatusClass(
                  selectedApp.appStatus
                )}`}
              >
                {selectedApp.appStatus}
              </span>
            </div>

            {selectedApp.rejectionReason && (
              <div
                className="dossier-section"
                style={{
                  background: "#fef2f2",
                  border: "1px solid #fecaca",
                  borderRadius: 10,
                  padding: 12,
                  color: "#991b1b",
                  fontSize: 13,
                }}
              >
                <strong>Rejection Reason:</strong> {selectedApp.rejectionReason}
              </div>
            )}

            <div className="dossier-section">
              <div className="dossier-section-title">
                Legal &amp; Registration Details
              </div>
              <div className="info-grid-2">
                <div className="info-field">
                  <div className="info-label">TIN / National ID / License</div>
                  <div className="info-val tabular-nums">
                    {selectedApp.licenseNumber}
                  </div>
                </div>
                <div className="info-field">
                  <div className="info-label">Application Type</div>
                  <div className="info-val">
                    {selectedApp.type} Membership ({selectedApp.submitted})
                  </div>
                </div>
                <div className="info-field">
                  <div className="info-label">Established Date</div>
                  <div className="info-val">{selectedApp.establishedDate}</div>
                </div>
                <div className="info-field">
                  <div className="info-label">Legal Form / Sector</div>
                  <div className="info-val">{selectedApp.legalForm}</div>
                </div>
                <div className="info-field" style={{ gridColumn: "1 / -1" }}>
                  <div className="info-label">Region &amp; Address</div>
                  <div className="info-val">
                    {selectedApp.region} · {selectedApp.city} — {selectedApp.address}
                  </div>
                </div>
              </div>
            </div>

            <div className="dossier-section">
              <div className="dossier-section-title">
                Applicant / Representative
              </div>
              <div className="info-grid-2">
                <div className="info-field">
                  <div className="info-label">Full Name &amp; Role</div>
                  <div className="info-val">
                    {selectedApp.representative.name} (
                    {selectedApp.representative.role})
                  </div>
                </div>
                <div className="info-field">
                  <div className="info-label">Contact Details</div>
                  <div className="info-val tabular-nums">
                    {selectedApp.representative.phone}
                    <br />
                    <span style={{ fontWeight: 400, color: "#475569" }}>
                      {selectedApp.representative.email}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="dossier-section">
              <div className="dossier-section-title">
                Social Mission &amp; Membership Reasons
              </div>
              <div className="mission-box" style={{ marginBottom: 10 }}>
                {selectedApp.socialMission}
              </div>
              <div className="mou-highlight-box">
                {selectedApp.profitReinvestmentClause}
              </div>
            </div>

            <div className="dossier-section">
              <div className="dossier-section-title">
                Fee Payment &amp; Submitted Documents
              </div>
              <div className="info-field" style={{ marginBottom: 10 }}>
                <div className="info-label">
                  Payment ({selectedApp.paymentStatus}) — {selectedApp.annualFee}
                </div>
                <div className="info-val tabular-nums">
                  Ref: {selectedApp.paymentRef}
                </div>
              </div>

              <div className="doc-chip-list">
                {selectedApp.documents.length === 0 && (
                  <div style={{ fontSize: 13, color: "#64748b" }}>
                    No documents uploaded with this application.
                  </div>
                )}
                {selectedApp.documents.map((doc) => (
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
              <div className="dossier-section-title">Verification Decision</div>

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
                <button
                  type="button"
                  className="approve-action-btn"
                  disabled={actionBusy}
                  onClick={() => void handleReview(selectedApp.id, "approved")}
                >
                  <Check size={16} /> Approve Application
                </button>

                <button
                  type="button"
                  className="reject-action-btn"
                  disabled={actionBusy}
                  onClick={() => setShowRejectInput((prev) => !prev)}
                >
                  <XCircle size={15} /> Reject with Reason
                </button>
              </div>

              {showRejectInput && (
                <div className="correction-note-box">
                  <textarea
                    className="correction-textarea"
                    placeholder="Specify missing documents or reason for rejection..."
                    value={rejectionReason}
                    onChange={(e) => setRejectionReason(e.target.value)}
                  />
                  <button
                    type="button"
                    className="reject-action-btn"
                    style={{ alignSelf: "flex-end" }}
                    disabled={actionBusy}
                    onClick={() =>
                      void handleReview(
                        selectedApp.id,
                        "rejected",
                        rejectionReason
                      )
                    }
                  >
                    Confirm Rejection
                  </button>
                </div>
              )}

              {selectedApp.appStatus === "Approved" &&
                !selectedApp.hasPendingPayment &&
                !selectedApp.hasPaidPayment && (
                  <div
                    className="correction-note-box"
                    style={{ marginTop: 14, paddingTop: 12, borderTop: "1px solid #e2e8f0" }}
                  >
                    <div className="info-label">
                      Set Custom Fee or Waive Fee (Approved Application)
                    </div>
                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
                      <input
                        type="number"
                        min={0}
                        className="type-select"
                        placeholder="Amount (ETB)"
                        disabled={waiveImmediately}
                        value={waiveImmediately ? "0" : customFeeAmount}
                        onChange={(e) => setCustomFeeAmount(e.target.value)}
                      />
                      <input
                        type="text"
                        className="type-select"
                        placeholder="Note / Reference"
                        value={feeNote}
                        onChange={(e) => setFeeNote(e.target.value)}
                      />
                      <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13 }}>
                        <input
                          type="checkbox"
                          checked={waiveImmediately}
                          onChange={(e) => setWaiveImmediately(e.target.checked)}
                        />
                        Waive immediately
                      </label>
                      <button
                        type="button"
                        className="approve-action-btn"
                        disabled={actionBusy}
                        onClick={() => void handleSetCustomFee(selectedApp.id)}
                      >
                        Save Fee
                      </button>
                    </div>
                  </div>
                )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
