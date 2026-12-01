    "use client";

    import React from "react";
    import Link from "next/link";
    import { Printer, ArrowLeft } from "lucide-react";
    import dashboardData from "../../data/dashboardData.json";
    import "../../overview.css";

    export default function PrintableReportPage() {
    const {
        adminUser,
        kpis,
        memberCategories,
        regionalDistribution,
        recentApplications,
    } = dashboardData;

    return (
        <div className="print-page-shell">
        <div className="print-toolbar no-print">
            <Link href="/admin" className="table-header-link">
            <ArrowLeft size={16} /> Back to Dashboard
            </Link>

            <button
            type="button"
            className="primary-print-btn"
            onClick={() => window.print()}
            >
            <Printer size={16} /> Print / Save PDF
            </button>
        </div>

        <div>
            <p className="cycle-eyebrow">
            SOCIAL ENTERPRISE ETHIOPIA · {adminUser.cycle}
            </p>
            <h1 className="hero-title">Membership &amp; Fee Summary Report</h1>
            <p className="hero-subtitle">
            Generated on {adminUser.currentDate} · Prepared by {adminUser.fullName}
            </p>
        </div>

        <div className="print-section-block">
            <h2 className="print-section-heading">Key Performance Metrics</h2>
            <div className="kpi-grid" style={{ marginBottom: 0 }}>
            {kpis.map((kpi) => (
                <div key={kpi.id} className="kpi-card">
                <span className="kpi-title">{kpi.title}</span>
                <div className="kpi-value tabular-nums" style={{ marginTop: 8 }}>
                    {kpi.value}
                </div>
                <span className="kpi-subtext">
                    {kpi.highlight} {kpi.subtext}
                </span>
                </div>
            ))}
            </div>
        </div>

        <div className="print-section-block">
            <h2 className="print-section-heading">
            Categories &amp; Regional Breakdown
            </h2>
            <div className="table-scroll">
            <table className="apps-table">
                <thead>
                <tr>
                    <th>Membership Category</th>
                    <th>Members</th>
                    <th>Share</th>
                    <th>Top Region</th>
                    <th>Regional Count</th>
                </tr>
                </thead>
                <tbody>
                {memberCategories.items.map((cat, index) => {
                    const reg = regionalDistribution[index];
                    return (
                    <tr key={cat.name}>
                        <td>{cat.name}</td>
                        <td className="tabular-nums">{cat.count}</td>
                        <td className="tabular-nums">{cat.percentage}%</td>
                        <td>{reg ? reg.region : "—"}</td>
                        <td className="tabular-nums">
                        {reg ? `${reg.count} (${reg.percentage}%)` : "—"}
                        </td>
                    </tr>
                    );
                })}
                </tbody>
            </table>
            </div>
        </div>

        <div className="print-section-block">
            <h2 className="print-section-heading">Recent Applications Snapshot</h2>
            <div className="table-scroll">
            <table className="apps-table">
                <thead>
                <tr>
                    <th>ID</th>
                    <th>Enterprise</th>
                    <th>City</th>
                    <th>Type</th>
                    <th>Payment</th>
                    <th>Status</th>
                </tr>
                </thead>
                <tbody>
                {recentApplications.map((app) => (
                    <tr key={app.id}>
                    <td className="tabular-nums">{app.id}</td>
                    <td>{app.name}</td>
                    <td>{app.city}</td>
                    <td>{app.type}</td>
                    <td>{app.paymentStatus}</td>
                    <td>{app.appStatus}</td>
                    </tr>
                ))}
                </tbody>
            </table>
            </div>
        </div>
        </div>
    );
    }