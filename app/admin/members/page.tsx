    "use client";

    import React, { useState, useMemo } from "react";
    import Link from "next/link";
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
    } from "lucide-react";
    import membersJson from "../data/membersData.json";
    import "../overview.css";
    import "../applications/applications.css";
    import "./members.css";

    type MemberRecord = (typeof membersJson)[number];

    const STATUS_TABS = [
    "All",
    "Active",
    "Expiring Soon",
    "Expired",
    "Suspended",
    ] as const;

    export default function MembersDirectoryPage() {
    const [members, setMembers] = useState<MemberRecord[]>(membersJson);
    const [statusFilter, setStatusFilter] = useState<string>("All");
    const [categoryFilter, setCategoryFilter] = useState<string>("All");
    const [regionFilter, setRegionFilter] = useState<string>("All");
    const [searchQuery, setSearchQuery] = useState<string>("");
    const [selectedMember, setSelectedMember] = useState<MemberRecord | null>(
        null
    );

    const categories = useMemo(
        () => Array.from(new Set(members.map((m) => m.category))),
        [members]
    );

    const regions = useMemo(
        () => Array.from(new Set(members.map((m) => m.region))),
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
            member.id.toLowerCase().includes(q) ||
            member.city.toLowerCase().includes(q) ||
            member.licenseNumber.toLowerCase().includes(q) ||
            member.representative.name.toLowerCase().includes(q);

        return matchesStatus && matchesCategory && matchesRegion && matchesSearch;
        });
    }, [members, statusFilter, categoryFilter, regionFilter, searchQuery]);

    const getMemberStatusClass = (status: string) => {
        switch (status.toLowerCase()) {
        case "active":
            return "active-member";
        case "expiring soon":
            return "expiring-soon";
        case "expired":
            return "expired-member";
        default:
            return "suspended-member";
        }
    };

    const handleRenewCertificate = (id: string) => {
        const nextRenewal = "Nov 30, 2027";
        setMembers((prev) =>
        prev.map((m) =>
            m.id === id
            ? {
                ...m,
                membershipStatus: "Active",
                feeStatus: "Paid",
                renewalDate: nextRenewal,
                }
            : m
        )
        );
        setSelectedMember((prev) =>
        prev && prev.id === id
            ? {
                ...prev,
                membershipStatus: "Active",
                feeStatus: "Paid",
                renewalDate: nextRenewal,
            }
            : prev
        );
    };

    const handleToggleSuspend = (member: MemberRecord) => {
        const nextStatus =
        member.membershipStatus === "Suspended" ? "Active" : "Suspended";
        setMembers((prev) =>
        prev.map((m) =>
            m.id === member.id ? { ...m, membershipStatus: nextStatus } : m
        )
        );
        setSelectedMember((prev) =>
        prev && prev.id === member.id
            ? { ...prev, membershipStatus: nextStatus }
            : prev
        );
    };

    const handleExportCsv = () => {
        const headers = [
        "Member ID",
        "Enterprise Name",
        "Category",
        "Region",
        "City",
        "Representative",
        "Renewal Date",
        "Status",
        "Annual Fee",
        ];
        const rows = filteredMembers.map((m) => [
        m.id,
        `"${m.name.replace(/"/g, '""')}"`,
        `"${m.category}"`,
        `"${m.region}"`,
        `"${m.city}"`,
        `"${m.representative.name}"`,
        `"${m.renewalDate}"`,
        m.membershipStatus,
        `"${m.annualFee}"`,
        ]);
        const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
        const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = "SEE_Members_Directory_2026.csv";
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
    const expiredCount = members.filter(
        (m) => m.membershipStatus === "Expired"
    ).length;
    const totalWorkforce = members.reduce((sum, m) => sum + m.employeesCount, 0);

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
                onClick={handleExportCsv}
                >
                <Download size={15} /> Export CSV
                </button>
            </div>
            </header>

            <section className="hero-header">
            <div>
                <p className="cycle-eyebrow">VERIFIED ENTERPRISE REGISTRY</p>
                <h1 className="hero-title">Members Directory</h1>
                <p className="hero-subtitle">
                Manage accredited social enterprises, certificate validity, and
                annual renewal compliance.
                </p>
            </div>
            </section>

            <section className="members-summary-strip">
            <div className="member-mini-stat">
                <span className="member-mini-label">Active Members</span>
                <span className="member-mini-val tabular-nums">{activeCount}</span>
            </div>
            <div className="member-mini-stat">
                <span className="member-mini-label">Expiring (Next 30d)</span>
                <span
                className="member-mini-val tabular-nums"
                style={{ color: "#b45309" }}
                >
                {expiringCount}
                </span>
            </div>
            <div className="member-mini-stat">
                <span className="member-mini-label">Expired / Overdue</span>
                <span
                className="member-mini-val tabular-nums"
                style={{ color: "#b91c1c" }}
                >
                {expiredCount}
                </span>
            </div>
            <div className="member-mini-stat">
                <span className="member-mini-label">Direct Workforce Represented</span>
                <span
                className="member-mini-val tabular-nums"
                style={{ color: "#065f46" }}
                >
                {totalWorkforce.toLocaleString()}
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
                placeholder="Search name, Member ID, TIN, city, or contact..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>

            <div className="members-select-group">
                <select
                className="type-select"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                aria-label="Filter by membership category"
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
                    <th>Enterprise</th>
                    <th>Category</th>
                    <th>Region</th>
                    <th>Representative</th>
                    <th>Renewal Date</th>
                    <th>Status</th>
                    <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredMembers.map((member) => (
                    <tr key={member.id}>
                        <td>
                        <div className="enterprise-cell">
                            <div className="enterprise-avatar">
                            {member.initials}
                            </div>
                            <div>
                            <div className="enterprise-name">{member.name}</div>
                            <div className="enterprise-sub tabular-nums">
                                {member.id} · {member.city}
                            </div>
                            </div>
                        </div>
                        </td>
                        <td style={{ fontSize: 13 }}>{member.category}</td>
                        <td style={{ fontSize: 13 }}>{member.region}</td>
                        <td>
                        <div style={{ fontSize: 13, fontWeight: 500 }}>
                            {member.representative.name}
                        </div>
                        <div className="enterprise-sub">
                            {member.representative.role}
                        </div>
                        </td>
                        <td className="tabular-nums" style={{ fontSize: 13 }}>
                        {member.renewalDate}
                        </td>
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
                            onClick={() => setSelectedMember(member)}
                        >
                            Manage
                        </button>
                        </td>
                    </tr>
                    ))}

                    {filteredMembers.length === 0 && (
                    <tr>
                        <td
                        colSpan={7}
                        style={{
                            textAlign: "center",
                            padding: "32px",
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
            aria-label={`Manage ${selectedMember.name}`}
            >
            <div
                className="review-drawer"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="drawer-top-bar no-print">
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <Building2 size={18} color="#065f46" />
                    <strong style={{ fontSize: 15 }}>
                    Accredited Member Profile
                    </strong>
                </div>

                <div className="drawer-actions">
                    <button
                    type="button"
                    className="primary-print-btn"
                    onClick={handlePrintProfile}
                    >
                    <Printer size={15} /> Print Certificate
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
                        {selectedMember.id} · {selectedMember.category}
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
                    Accreditation &amp; Renewal Standing
                </div>
                <div className="info-grid-2">
                    <div className="info-field">
                    <div className="info-label">Member Since</div>
                    <div className="info-val">{selectedMember.memberSince}</div>
                    </div>
                    <div className="info-field">
                    <div className="info-label">Next Renewal Due</div>
                    <div className="info-val">{selectedMember.renewalDate}</div>
                    </div>
                    <div className="info-field">
                    <div className="info-label">Annual Fee Tier</div>
                    <div className="info-val tabular-nums">
                        {selectedMember.annualFee} ({selectedMember.feeStatus})
                    </div>
                    </div>
                    <div className="info-field">
                    <div className="info-label">Direct Employees</div>
                    <div className="info-val tabular-nums">
                        {selectedMember.employeesCount} staff
                    </div>
                    </div>
                </div>
                </div>

                <div className="dossier-section">
                <div className="dossier-section-title">
                    Legal &amp; Registration Details
                </div>
                <div className="info-grid-2">
                    <div className="info-field">
                    <div className="info-label">TIN / License Number</div>
                    <div className="info-val tabular-nums">
                        {selectedMember.licenseNumber}
                    </div>
                    </div>
                    <div className="info-field">
                    <div className="info-label">Legal Form &amp; Est.</div>
                    <div className="info-val">
                        {selectedMember.legalForm} ({selectedMember.establishedDate})
                    </div>
                    </div>
                    <div className="info-field" style={{ gridColumn: "1 / -1" }}>
                    <div className="info-label">Region &amp; Physical Address</div>
                    <div className="info-val">
                        {selectedMember.region} — {selectedMember.address}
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
                    <div className="info-label">Full Name &amp; Role</div>
                    <div className="info-val">
                        {selectedMember.representative.name} (
                        {selectedMember.representative.role})
                    </div>
                    </div>
                    <div className="info-field">
                    <div className="info-label">Contact Details</div>
                    <div className="info-val tabular-nums">
                        {selectedMember.representative.phone}
                        <br />
                        <span style={{ fontWeight: 400, color: "#475569" }}>
                        {selectedMember.representative.email}
                        </span>
                    </div>
                    </div>
                </div>
                </div>

                <div className="dossier-section">
                <div className="dossier-section-title">
                    Social Mission &amp; 51% Profit Reinvestment
                </div>
                <div className="mission-box" style={{ marginBottom: 10 }}>
                    {selectedMember.socialMission}
                </div>
                <div className="mou-highlight-box">
                    <strong>Verified Governance Clause:</strong>{" "}
                    {selectedMember.profitReinvestmentClause}
                </div>
                </div>

                <div className="dossier-section">
                <div className="dossier-section-title">
                    Compliance &amp; Certificates on File
                </div>
                <div className="doc-chip-list">
                    {selectedMember.documents.map((doc) => (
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
                    Membership Lifecycle Actions
                </div>
                <div className="member-action-grid">
                    <button
                    type="button"
                    className="renew-cert-btn"
                    onClick={() => handleRenewCertificate(selectedMember.id)}
                    >
                    <RefreshCw size={15} />
                    {selectedMember.membershipStatus === "Active"
                        ? "Extend Certificate (+1 Yr)"
                        : "Record Renewal & Activate"}
                    </button>

                    <button
                    type="button"
                    className="suspend-toggle-btn"
                    onClick={() => handleToggleSuspend(selectedMember)}
                    >
                    {selectedMember.membershipStatus === "Suspended" ? (
                        <>
                        <ShieldCheck size={15} color="#059669" /> Reinstate Member
                        </>
                    ) : (
                        <>
                        <ShieldAlert size={15} color="#b91c1c" /> Suspend
                        </>
                    )}
                    </button>
                </div>
                </div>
            </div>
            </div>
        )}
        </div>
    );
    }