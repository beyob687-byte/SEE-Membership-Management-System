"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Users,
  FileText,
  Wallet,
  Calendar,
  Bell,
  LogOut,
  Download,
  ArrowRight,
  Printer,
  X,
  Building2,
  CheckCircle2,
  Paperclip,
  RefreshCw,
  Check,
  XCircle,
  ExternalLink,
} from "lucide-react";
import { useAuth } from "@/components/AuthProvider";
import { ApiError } from "@/lib/api";
import {
  fetchAdminApplications,
  fetchAdminStats,
  fetchFinanceSummary,
  reviewApplication,
  type AdminStatsResponse,
  type FinanceSummaryResponse,
} from "@/lib/admin-api";
import { ROUTES } from "@/lib/routes";
import type { BackendApplication } from "@/types/profile";
import {
  buildAdminNotifications,
  buildDashboardChartData,
  formatEtbAmount,
  getInitials,
  mapApplicationToView,
  type AdminApplicationView,
} from "../lib/admin-mappers";
import DashboardCharts from "./charts/dashboardCharts";

const AMHARIC_LABELS = {
  dashboard: "ዳሽቦርድ",
  eyebrow: "ሶሻል ኢንተርፕራይዝ ኢትዮጵያ · የቀጥታ መረጃ",
  greeting: "እንኳን ደህና መጡ",
  subtitle: "የአባልነት ማመልከቻዎች፣ እድሳቶች እና የዓመታዊ ክፍያዎች ወቅታዊ መረጃ።",
  exportReport: "ሪፖርት አውጣ",
  kpiTitles: {
    users: "ጠቅላላ ተጠቃሚዎች",
    applications: "ማመልከቻዎች",
    revenue: "የተሰበሰበ ገቢ",
    certificates: "የተሰጡ ሰርተፊኬቶች",
  } as Record<string, string>,
  recentApplications: "የቅርብ ጊዜ ማመልከቻዎች",
  viewAll: "ሁሉንም ማመልከቻዎች ይመልከቱ",
  review: "ገምግም",
};

export default function DashboardClient() {
  const router = useRouter();
  const { user, logout } = useAuth();

  const [lang, setLang] = useState<"en" | "am">("en");
  const [stats, setStats] = useState<AdminStatsResponse | null>(null);
  const [finance, setFinance] = useState<FinanceSummaryResponse | null>(null);
  const [applications, setApplications] = useState<AdminApplicationView[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [selectedApp, setSelectedApp] = useState<AdminApplicationView | null>(null);
  const [actionBusy, setActionBusy] = useState(false);
  const [actionFeedback, setActionFeedback] = useState<string | null>(null);

  const fetchDashboard = useCallback(async () => {
    const [statsRes, appsRes, financeRes] = await Promise.all([
      fetchAdminStats(),
      fetchAdminApplications(),
      fetchFinanceSummary().catch(() => null),
    ]);
    return { statsRes, appsRes, financeRes };
  }, []);

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { statsRes, appsRes, financeRes } = await fetchDashboard();
      setStats(statsRes);
      setFinance(financeRes);
      const rawApps: BackendApplication[] = Array.isArray(appsRes) ? appsRes : [];
      setApplications(rawApps.map(mapApplicationToView));
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        logout();
        router.replace(ROUTES.LOGIN);
        return;
      }
      setError(
        err instanceof ApiError
          ? err.message
          : "Could not load admin dashboard data from the backend."
      );
    } finally {
      setLoading(false);
    }
  }, [fetchDashboard, logout, router]);

  useEffect(() => {
    let active = true;
    fetchDashboard()
      .then(({ statsRes, appsRes, financeRes }) => {
        if (!active) return;
        setStats(statsRes);
        setFinance(financeRes);
        const rawApps: BackendApplication[] = Array.isArray(appsRes) ? appsRes : [];
        setApplications(rawApps.map(mapApplicationToView));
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
            : "Could not load admin dashboard data from the backend."
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [fetchDashboard, logout, router]);

  const handleLogout = () => {
    logout();
    router.push(ROUTES.LOGIN);
  };

  const handleReviewDecision = async (
    appId: string,
    decision: "approved" | "rejected"
  ) => {
    setActionBusy(true);
    setActionFeedback(null);
    try {
      const updated = await reviewApplication(appId, { status: decision });
      const mapped = mapApplicationToView(updated);
      setApplications((prev) =>
        prev.map((item) => (item.id === appId ? mapped : item))
      );
      setSelectedApp(mapped);
      setActionFeedback(
        `Application ${decision === "approved" ? "approved" : "rejected"} successfully.`
      );
      // Refresh aggregate stats in background
      void fetchAdminStats().then(setStats).catch(() => {});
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

  const adminName = user?.full_name || "Admin";
  const adminFirstName = adminName.split(/\s+/)[0] || "Admin";
  const adminInitials = getInitials(adminName);
  const currentDateLabel = new Date().toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  const pendingCount = stats?.applications?.pending ??
    applications.filter((a) => a.appStatus === "Pending").length;

  const unreadNotifCount = useMemo(() => {
    let readIds = new Set<string>();
    if (typeof window !== "undefined") {
      try {
        const raw = window.localStorage.getItem("see_admin_read_notifications_v1");
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) readIds = new Set(parsed.map(String));
        }
      } catch {
        // Ignore storage errors
      }
    }
    return buildAdminNotifications(
      applications.map((a) => a.raw),
      [],
      readIds
    ).filter((n) => !n.isRead && n.category !== "system").length;
  }, [applications]);

  const kpis = useMemo(() => {
    const totalUsers = stats?.users?.total ?? 0;
    const activeUsers = stats?.users?.active ?? 0;
    const totalApps = stats?.applications?.total ?? applications.length;
    const approvedApps = stats?.applications?.approved ?? 0;
    const totalRev = finance?.totalRevenue ?? 0;
    const paidCount = finance?.paidCount ?? 0;
    const validCerts = stats?.certificates?.valid ?? 0;
    const totalCerts = stats?.certificates?.total ?? 0;

    return [
      {
        id: "users",
        title: "Registered Users",
        value: totalUsers.toLocaleString(),
        highlight: `${activeUsers} active`,
        highlightColor: "positive",
        subtext: "accounts in registry",
        iconType: "users",
      },
      {
        id: "applications",
        title: "Applications",
        value: totalApps.toLocaleString(),
        highlight: `${pendingCount} pending`,
        highlightColor: pendingCount > 0 ? "warning" : "positive",
        subtext: `· ${approvedApps} approved`,
        iconType: "file",
      },
      {
        id: "revenue",
        title: "Collected Revenue",
        value: formatEtbAmount(totalRev),
        highlight: `${paidCount} paid`,
        highlightColor: "positive",
        subtext: `${finance?.pendingCount ?? 0} pending payments`,
        iconType: "wallet",
      },
      {
        id: "certificates",
        title: "Issued Certificates",
        value: validCerts.toLocaleString(),
        highlight: `${totalCerts} total`,
        highlightColor: "positive",
        subtext: `${stats?.certificates?.revoked ?? 0} revoked`,
        iconType: "calendar",
      },
    ];
  }, [stats, finance, applications.length, pendingCount]);

  const chartData = useMemo(
    () => buildDashboardChartData(stats, applications),
    [stats, applications]
  );

  const recentApplications = useMemo(
    () => applications.slice(0, 6),
    [applications]
  );

  const renderKpiIcon = (type: string) => {
    switch (type) {
      case "users":
        return <Users size={18} />;
      case "file":
        return <FileText size={18} />;
      case "wallet":
        return <Wallet size={18} />;
      default:
        return <Calendar size={18} />;
    }
  };

  const getStatusClass = (status: string) => {
    const normalized = status.toLowerCase();
    if (normalized === "paid" || normalized === "approved") return "verified";
    if (normalized === "rejected" || normalized === "failed") return "returned";
    return "pending";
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
            <span>SEE Registry</span>
            <span>/</span>
            <span className="breadcrumb-current">
              {lang === "am" ? AMHARIC_LABELS.dashboard : "Dashboard"}
            </span>
          </div>

          <div className="topbar-actions">
            <div className="lang-toggle" aria-label="Language toggle">
              <button
                type="button"
                className={`lang-option-btn ${lang === "en" ? "active" : ""}`}
                onClick={() => setLang("en")}
              >
                EN
              </button>
              <span>/</span>
              <button
                type="button"
                className={`lang-option-btn ${lang === "am" ? "active" : ""}`}
                onClick={() => setLang("am")}
              >
                አማ
              </button>
            </div>

            <Link
              href="/admin/notifications"
              className="notif-static-box"
              aria-label={`${unreadNotifCount} unread notifications`}
              title="View notifications"
            >
              <Bell size={18} />
              <span className="notif-count-badge tabular-nums">
                {unreadNotifCount}
              </span>
            </Link>

            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
              }}
              title={adminName}
            >
              <div className="avatar-pill">{adminInitials}</div>
              <span
                style={{
                  fontSize: 13.5,
                  fontWeight: 600,
                  color: "#0f172a",
                  maxWidth: 140,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {adminName}
              </span>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="admin-topbar-signout"
            >
              <LogOut size={15} aria-hidden="true" />
              <span>Sign out</span>
            </button>
          </div>
        </header>

        <section className="hero-header">
          <div>
            <p className="cycle-eyebrow">
              {lang === "am"
                ? AMHARIC_LABELS.eyebrow
                : "SOCIAL ENTERPRISE ETHIOPIA · LIVE REGISTRY"}
            </p>
            <h1 className="hero-title">
              {lang === "am"
                ? `${AMHARIC_LABELS.greeting}፣ ${adminFirstName}`
                : `Welcome back, ${adminFirstName}`}
            </h1>
            <p className="hero-subtitle">
              {lang === "am"
                ? AMHARIC_LABELS.subtitle
                : "Live overview across membership applications, certificates, and annual fees."}
            </p>
          </div>

          <div className="hero-right">
            <button
              type="button"
              onClick={() => void loadDashboard()}
              className="export-btn"
              disabled={loading}
            >
              <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
              Refresh
            </button>
            <Link href="/admin/reports/print" className="export-btn">
              <Download size={15} />
              {lang === "am" ? AMHARIC_LABELS.exportReport : "Export report"}
            </Link>
            <span className="date-display">
              <Calendar size={15} />
              {currentDateLabel}
            </span>
          </div>
        </section>

        {error && (
          <div
            className="panel-card"
            style={{
              marginBottom: 20,
              borderColor: "#fecaca",
              background: "#fef2f2",
              color: "#991b1b",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 12,
            }}
          >
            <span>{error}</span>
            <button
              type="button"
              className="review-btn"
              onClick={() => void loadDashboard()}
            >
              Retry
            </button>
          </div>
        )}

        <section className="kpi-grid">
          {kpis.map((kpi) => (
            <div key={kpi.id} className="kpi-card">
              <div className="kpi-top">
                <div className={`kpi-icon-box ${kpi.iconType}`}>
                  {renderKpiIcon(kpi.iconType)}
                </div>
                <span className="kpi-title">
                  {lang === "am" && AMHARIC_LABELS.kpiTitles[kpi.id]
                    ? AMHARIC_LABELS.kpiTitles[kpi.id]
                    : kpi.title}
                </span>
              </div>

              <div className="kpi-value tabular-nums">
                {loading ? "—" : kpi.value}
              </div>

              <div className="kpi-footer">
                <span className={`kpi-highlight ${kpi.highlightColor}`}>
                  {kpi.highlight}
                </span>
                <span className="kpi-subtext">{kpi.subtext}</span>
              </div>
            </div>
          ))}
        </section>

        <DashboardCharts
          activity={chartData.membershipActivity}
          categories={chartData.memberCategories}
          regions={chartData.regionalDistribution}
        />

        <section className="panel-card">
          <div className="panel-header">
            <div>
              <h2 className="panel-title">
                {lang === "am"
                  ? AMHARIC_LABELS.recentApplications
                  : "Recent applications"}
              </h2>
              <p className="panel-subtitle">
                Latest submissions from the live database
              </p>
            </div>

            <Link href="/admin/applications" className="table-header-link">
              {lang === "am" ? AMHARIC_LABELS.viewAll : "View all applications"}{" "}
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="table-scroll">
            <table className="apps-table">
              <thead>
                <tr>
                  <th>Applicant / Enterprise</th>
                  <th>Category</th>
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
                      colSpan={6}
                      style={{ textAlign: "center", padding: "32px", color: "#64748b" }}
                    >
                      Loading live applications...
                    </td>
                  </tr>
                )}

                {!loading && recentApplications.length === 0 && (
                  <tr>
                    <td
                      colSpan={6}
                      style={{ textAlign: "center", padding: "32px", color: "#94a3b8" }}
                    >
                      No membership applications found in the database yet.
                    </td>
                  </tr>
                )}

                {!loading &&
                  recentApplications.map((app) => (
                    <tr key={app.id}>
                      <td>
                        <div className="enterprise-cell">
                          <div className="enterprise-avatar">{app.initials}</div>
                          <div>
                            <div className="enterprise-name">{app.name}</div>
                            <div className="enterprise-sub">
                              {app.representative.email} · {app.city}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td>{app.category}</td>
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
                          className={`status-pill ${getStatusClass(app.appStatus)}`}
                        >
                          {app.appStatus}
                        </span>
                      </td>
                      <td>
                        <button
                          type="button"
                          className="review-btn"
                          onClick={() => {
                            setActionFeedback(null);
                            setSelectedApp(app);
                          }}
                        >
                          {lang === "am" ? AMHARIC_LABELS.review : "Review"}
                        </button>
                      </td>
                    </tr>
                  ))}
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
          aria-label={`Review ${selectedApp.name}`}
        >
          <div className="review-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-top-bar no-print">
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Building2 size={18} color="#065f46" />
                <strong style={{ fontSize: 15 }}>
                  Application Dossier
                </strong>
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

            <div className="dossier-section">
              <div className="dossier-section-title">
                Registration &amp; Contact Details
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
                    {selectedApp.type} ({selectedApp.submitted})
                  </div>
                </div>
                <div className="info-field">
                  <div className="info-label">Applicant / Representative</div>
                  <div className="info-val">
                    {selectedApp.representative.name} ({selectedApp.representative.role})
                  </div>
                </div>
                <div className="info-field">
                  <div className="info-label">Contact</div>
                  <div className="info-val tabular-nums">
                    {selectedApp.representative.phone}
                    <br />
                    <span style={{ fontWeight: 400, color: "#475569" }}>
                      {selectedApp.representative.email}
                    </span>
                  </div>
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
                Social Mission &amp; Notes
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
                  Fee ({selectedApp.paymentStatus}) — {selectedApp.annualFee}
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
                      <Paperclip size={14} color="#065f46" />
                      {doc.label}: {doc.fileName}
                    </span>
                    <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <ExternalLink size={14} color="#065f46" />
                      <CheckCircle2 size={15} color="#059669" />
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <div className="decision-box no-print">
              <div className="dossier-section-title">Quick Review Decision</div>
              {actionFeedback && (
                <div
                  style={{
                    marginBottom: 10,
                    fontSize: 13,
                    color: "#065f46",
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
                  onClick={() => void handleReviewDecision(selectedApp.id, "approved")}
                >
                  <Check size={16} /> Approve
                </button>
                <button
                  type="button"
                  className="reject-action-btn"
                  disabled={actionBusy}
                  onClick={() => void handleReviewDecision(selectedApp.id, "rejected")}
                >
                  <XCircle size={15} /> Reject
                </button>
                <Link
                  href="/admin/applications"
                  className="return-action-btn"
                  style={{ textDecoration: "none" }}
                >
                  Full Queue
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
