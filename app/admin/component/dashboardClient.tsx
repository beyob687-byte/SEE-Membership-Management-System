    "use client";

    import React, { useState } from "react";
    import Link from "next/link";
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
    } from "lucide-react";
    import { signOut } from "@/app/profile/actions";
    import DashboardCharts from "./charts/dashboardCharts";

    interface ApplicationItem {
    id: string;
    initials: string;
    name: string;
    city: string;
    region: string;
    address: string;
    type: string;
    category: string;
    licenseNumber: string;
    establishedDate: string;
    legalForm: string;
    representative: {
        name: string;
        role: string;
        email: string;
        phone: string;
    };
    socialMission: string;
    profitReinvestmentClause: string;
    paymentRef: string;
    documents: string[];
    submitted: string;
    paymentStatus: string;
    appStatus: string;
    }

    interface DashboardClientProps {
    data: {
        adminUser: {
        firstName: string;
        fullName: string;
        initials: string;
        cycle: string;
        currentDate: string;
        };
        notificationCount: number;
        amharic: {
        dashboard: string;
        eyebrow: string;
        greeting: string;
        subtitle: string;
        exportReport: string;
        kpiTitles: Record<string, string>;
        recentApplications: string;
        viewAll: string;
        review: string;
        };
        kpis: {
        id: string;
        title: string;
        value: string;
        highlight: string;
        highlightColor: string;
        subtext: string;
        iconType: string;
        }[];
        membershipActivity: {
        totalApplications: number;
        growthRate: string;
        monthly: { month: string; newReg: number; renewals: number }[];
        };
        memberCategories: {
        totalMembers: number;
        items: { name: string; percentage: number; count: number; color: string }[];
        };
        regionalDistribution: {
        region: string;
        count: number;
        percentage: number;
        }[];
        recentApplications: ApplicationItem[];
    };
    }

    export default function DashboardClient({ data }: DashboardClientProps) {
    const [lang, setLang] = useState<"en" | "am">("en");
    const [selectedApp, setSelectedApp] = useState<ApplicationItem | null>(null);

    const {
        adminUser,
        notificationCount,
        amharic,
        kpis,
        membershipActivity,
        memberCategories,
        regionalDistribution,
        recentApplications,
    } = data;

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
        if (normalized === "verified") return "verified";
        if (normalized === "returned") return "returned";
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
            {/* Top Header Bar */}
            <header className="topbar">
            <div className="breadcrumb">
                <span>SEE Registry</span>
                <span>/</span>
                <span className="breadcrumb-current">
                {lang === "am" ? amharic.dashboard : "Dashboard"}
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

                <div
                className="notif-static-box"
                aria-label={`${notificationCount} notifications`}
                >
                <Bell size={18} />
                <span className="notif-count-badge tabular-nums">
                    {notificationCount}
                </span>
                </div>

                <div className="avatar-pill" title={adminUser.fullName}>
                {adminUser.initials}
                </div>

                <form action={signOut}>
                <button type="submit" className="admin-topbar-signout">
                    <LogOut size={15} aria-hidden="true" />
                    <span>Sign out</span>
                </button>
                </form>
            </div>
            </header>

            <section className="hero-header">
            <div>
                <p className="cycle-eyebrow">
                {lang === "am"
                    ? amharic.eyebrow
                    : `SOCIAL ENTERPRISE ETHIOPIA · ${adminUser.cycle}`}
                </p>
                <h1 className="hero-title">
                {lang === "am"
                    ? amharic.greeting
                    : `Good morning, ${adminUser.firstName}`}
                </h1>
                <p className="hero-subtitle">
                {lang === "am"
                    ? amharic.subtitle
                    : "Here's the latest across membership, renewals, and annual fees."}
                </p>
            </div>

            <div className="hero-right">
                <Link href="/admin/reports/print" className="export-btn">
                <Download size={15} />
                {lang === "am" ? amharic.exportReport : "Export report"}
                </Link>
                <span className="date-display">
                <Calendar size={15} />
                {adminUser.currentDate}
                </span>
            </div>
            </section>

            <section className="kpi-grid">
            {kpis.map((kpi) => (
                <div key={kpi.id} className="kpi-card">
                <div className="kpi-top">
                    <div className={`kpi-icon-box ${kpi.iconType}`}>
                    {renderKpiIcon(kpi.iconType)}
                    </div>
                    <span className="kpi-title">
                    {lang === "am" && amharic.kpiTitles[kpi.id]
                        ? amharic.kpiTitles[kpi.id]
                        : kpi.title}
                    </span>
                </div>

                <div className="kpi-value tabular-nums">{kpi.value}</div>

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
            activity={membershipActivity}
            categories={memberCategories}
            regions={regionalDistribution}
            />

            <section className="panel-card">
            <div className="panel-header">
                <div>
                <h2 className="panel-title">
                    {lang === "am"
                    ? amharic.recentApplications
                    : "Recent applications"}
                </h2>
                <p className="panel-subtitle">
                    Latest submissions awaiting your attention
                </p>
                </div>

                <Link href="/admin/applications" className="table-header-link">
                {lang === "am" ? amharic.viewAll : "View all applications"}{" "}
                <ArrowRight size={15} />
                </Link>
            </div>

            <div className="table-scroll">
                <table className="apps-table">
                <thead>
                    <tr>
                    <th>Enterprise</th>
                    <th>Type</th>
                    <th>Submitted</th>
                    <th>Payment</th>
                    <th>Application Status</th>
                    <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {recentApplications.map((app) => (
                    <tr key={app.id}>
                        <td>
                        <div className="enterprise-cell">
                            <div className="enterprise-avatar">{app.initials}</div>
                            <div>
                            <div className="enterprise-name">{app.name}</div>
                            <div className="enterprise-sub">
                                {app.id} · {app.city}
                            </div>
                            </div>
                        </div>
                        </td>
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
                            className={`status-pill ${getStatusClass(app.appStatus)}`}
                        >
                            {app.appStatus}
                        </span>
                        </td>
                        <td>
                        <button
                            type="button"
                            className="review-btn"
                            onClick={() => setSelectedApp(app)}
                        >
                            {lang === "am" ? amharic.review : "Review"}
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
            <div
                className="review-drawer"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="drawer-top-bar no-print">
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <Building2 size={18} color="#065f46" />
                    <strong style={{ fontSize: 15 }}>
                    Enterprise Application Dossier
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
                        {selectedApp.id} · {selectedApp.category}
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
                    Legal &amp; Registration Details
                </div>
                <div className="info-grid-2">
                    <div className="info-field">
                    <div className="info-label">TIN / License Number</div>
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
                    <div className="info-label">Legal Form</div>
                    <div className="info-val">{selectedApp.legalForm}</div>
                    </div>
                    <div className="info-field" style={{ gridColumn: "1 / -1" }}>
                    <div className="info-label">Region &amp; Physical Address</div>
                    <div className="info-val">
                        {selectedApp.region} — {selectedApp.address}
                    </div>
                    </div>
                </div>
                </div>

                <div className="dossier-section">
                <div className="dossier-section-title">
                    Authorized Representative
                </div>
                <div className="info-grid-2">
                    <div className="info-field">
                    <div className="info-label">Full Name &amp; Title</div>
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
                    Social Mission &amp; Governance Compliance
                </div>
                <div className="mission-box" style={{ marginBottom: 10 }}>
                    {selectedApp.socialMission}
                </div>
                <div className="mou-highlight-box">
                    <strong>MoU (51% Profit Reinvestment):</strong>{" "}
                    {selectedApp.profitReinvestmentClause}
                </div>
                </div>

                <div className="dossier-section">
                <div className="dossier-section-title">
                    Fee Payment &amp; Submitted Documents
                </div>
                <div className="info-field" style={{ marginBottom: 10 }}>
                    <div className="info-label">
                    Payment Reference ({selectedApp.paymentStatus})
                    </div>
                    <div className="info-val tabular-nums">
                    {selectedApp.paymentRef}
                    </div>
                </div>

                <div className="doc-chip-list">
                    {selectedApp.documents.map((doc) => (
                    <div key={doc} className="doc-chip-item">
                        <span
                        style={{ display: "flex", alignItems: "center", gap: 8 }}
                        >
                        <Paperclip size={14} color="#065f46" />
                        {doc}
                        </span>
                        <CheckCircle2 size={15} color="#059669" />
                    </div>
                    ))}
                </div>
                </div>
            </div>
            </div>
        )}
        </div>
    );
    }