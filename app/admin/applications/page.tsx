    "use client";

    import React, { useState } from "react";
    import Link from "next/link";
    import {
    ArrowLeft,
    Building2,
    Printer,
    X,
    Paperclip,
    CheckCircle2,
    RotateCcw,
    XCircle,
    Check,
    } from "lucide-react";
    import applicationsJson from "../data/applicationsData.json";
    import "../overview.css";
    import "./applications.css";

    type ApplicationRecord = (typeof applicationsJson)[number];

    const STATUS_TABS = [
    "All",
    "Under review",
    "Pending payment",
    "Returned",
    "Approved",
    ] as const;

    export default function AllApplicationsPage() {
    const [applications, setApplications] =
        useState<ApplicationRecord[]>(applicationsJson);
    const [statusFilter, setStatusFilter] = useState<string>("All");
    const [typeFilter, setTypeFilter] = useState<string>("All");
    const [selectedApp, setSelectedApp] = useState<ApplicationRecord | null>(
        null
    );
    const [showReturnInput, setShowReturnInput] = useState(false);
    const [returnReason, setReturnReason] = useState("");

    const filteredApps = applications.filter((app) => {
        const matchesStatus =
        statusFilter === "All" || app.appStatus === statusFilter;
        const matchesType = typeFilter === "All" || app.type === typeFilter;
        return matchesStatus && matchesType;
    });

    const getStatusClass = (status: string) => {
        const normalized = status.toLowerCase();
        if (normalized === "verified" || normalized === "approved")
        return "approved";
        if (normalized === "returned" || normalized === "rejected")
        return "returned";
        return "pending";
    };

    const updateApplicationStatus = (id: string, newStatus: string) => {
        setApplications((prev) =>
        prev.map((item) =>
            item.id === id ? { ...item, appStatus: newStatus } : item
        )
        );
        setSelectedApp((prev) =>
        prev && prev.id === id ? { ...prev, appStatus: newStatus } : prev
        );
        setShowReturnInput(false);
        setReturnReason("");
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

            <Link href="/admin" className="table-header-link">
                <ArrowLeft size={15} /> Back to Dashboard
            </Link>
            </header>

            <section className="hero-header">
            <div>
                <p className="cycle-eyebrow">MEMBERSHIP &amp; RENEWAL QUEUE</p>
                <h1 className="hero-title">All Applications</h1>
                <p className="hero-subtitle">
                Review enterprise eligibility, 51% profit reinvestment MoUs, and
                annual fee verifications.
                </p>
            </div>
            </section>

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

            <section className="panel-card">
            <div className="table-scroll">
                <table className="apps-table">
                <thead>
                    <tr>
                    <th>Enterprise</th>
                    <th>Category</th>
                    <th>Type</th>
                    <th>Submitted</th>
                    <th>Payment</th>
                    <th>Application Status</th>
                    <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredApps.map((app) => (
                    <tr key={app.id}>
                        <td>
                        <div className="enterprise-cell">
                            <div className="enterprise-avatar">{app.initials}</div>
                            <div>
                            <div className="enterprise-name">{app.name}</div>
                            <div className="enterprise-sub tabular-nums">
                                {app.id} · {app.city}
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
                            setShowReturnInput(false);
                            }}
                        >
                            Review
                        </button>
                        </td>
                    </tr>
                    ))}

                    {filteredApps.length === 0 && (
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

                <div className="decision-box no-print">
                <div className="dossier-section-title">
                    Verification Decision
                </div>
                <div className="decision-btn-row">
                    <button
                    type="button"
                    className="approve-action-btn"
                    onClick={() =>
                        updateApplicationStatus(selectedApp.id, "Approved")
                    }
                    >
                    <Check size={16} /> Approve Application
                    </button>

                    <button
                    type="button"
                    className="return-action-btn"
                    onClick={() => setShowReturnInput(!showReturnInput)}
                    >
                    <RotateCcw size={15} /> Return
                    </button>

                    <button
                    type="button"
                    className="reject-action-btn"
                    onClick={() =>
                        updateApplicationStatus(selectedApp.id, "Rejected")
                    }
                    >
                    <XCircle size={15} /> Reject
                    </button>
                </div>

                {showReturnInput && (
                    <div className="correction-note-box">
                    <textarea
                        className="correction-textarea"
                        placeholder="Specify missing documents or MoU corrections required..."
                        value={returnReason}
                        onChange={(e) => setReturnReason(e.target.value)}
                    />
                    <button
                        type="button"
                        className="return-action-btn"
                        style={{ alignSelf: "flex-end" }}
                        onClick={() =>
                        updateApplicationStatus(selectedApp.id, "Returned")
                        }
                    >
                        Confirm &amp; Send Correction Notice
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