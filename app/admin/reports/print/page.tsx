"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Printer, ArrowLeft } from "lucide-react";
import { useAuth } from "@/components/AuthProvider";
import {
  fetchAdminApplications,
  fetchAdminStats,
  fetchFinanceSummary,
  type AdminStatsResponse,
  type FinanceSummaryResponse,
} from "@/lib/admin-api";
import type { BackendApplication } from "@/types/profile";
import {
  buildDashboardChartData,
  formatEtbAmount,
  mapApplicationToView,
  type AdminApplicationView,
} from "../../lib/admin-mappers";
import "../../overview.css";

export default function PrintableReportPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState<AdminStatsResponse | null>(null);
  const [finance, setFinance] = useState<FinanceSummaryResponse | null>(null);
  const [applications, setApplications] = useState<AdminApplicationView[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const [statsRes, appsRes, financeRes] = await Promise.all([
          fetchAdminStats(),
          fetchAdminApplications(),
          fetchFinanceSummary().catch(() => null),
        ]);
        if (!active) return;
        setStats(statsRes);
        setFinance(financeRes);
        const raw: BackendApplication[] = Array.isArray(appsRes) ? appsRes : [];
        setApplications(raw.map(mapApplicationToView));
      } finally {
        if (active) setLoading(false);
      }
    };
    void load();
    return () => {
      active = false;
    };
  }, []);

  const chartData = useMemo(
    () => buildDashboardChartData(stats, applications),
    [stats, applications]
  );

  const kpis = useMemo(() => {
    return [
      {
        id: "users",
        title: "Registered Users",
        value: String(stats?.users?.total ?? 0),
        highlight: `${stats?.users?.active ?? 0} active`,
        subtext: "in registry",
      },
      {
        id: "applications",
        title: "Applications",
        value: String(stats?.applications?.total ?? applications.length),
        highlight: `${stats?.applications?.approved ?? 0} approved`,
        subtext: `(${stats?.applications?.pending ?? 0} pending)`,
      },
      {
        id: "revenue",
        title: "Collected Revenue",
        value: formatEtbAmount(finance?.totalRevenue ?? 0),
        highlight: `${finance?.paidCount ?? 0} paid`,
        subtext: `(${finance?.pendingCount ?? 0} pending)`,
      },
      {
        id: "certificates",
        title: "Valid Certificates",
        value: String(stats?.certificates?.valid ?? 0),
        highlight: `${stats?.certificates?.total ?? 0} total`,
        subtext: "issued",
      },
    ];
  }, [stats, finance, applications.length]);

  const currentDate = new Date().toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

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
        <p className="cycle-eyebrow">SOCIAL ENTERPRISE ETHIOPIA · LIVE REPORT</p>
        <h1 className="hero-title">Membership &amp; Fee Summary Report</h1>
        <p className="hero-subtitle">
          Generated on {currentDate} · Prepared by {user?.full_name || "Admin"}
        </p>
      </div>

      {loading ? (
        <div style={{ padding: "24px 0", color: "#64748b" }}>
          Loading live report data...
        </div>
      ) : (
        <>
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
              Membership Categories
            </h2>
            <div className="table-scroll">
              <table className="apps-table">
                <thead>
                  <tr>
                    <th>Membership Category</th>
                    <th>Applications</th>
                    <th>Share</th>
                  </tr>
                </thead>
                <tbody>
                  {chartData.memberCategories.items.map((cat) => (
                    <tr key={cat.name}>
                      <td style={{ fontWeight: 600 }}>{cat.name}</td>
                      <td className="tabular-nums">{cat.count}</td>
                      <td className="tabular-nums">{cat.percentage}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="print-section-block">
            <h2 className="print-section-heading">
              Regional Breakdown
            </h2>
            <div className="table-scroll">
              <table className="apps-table">
                <thead>
                  <tr>
                    <th>Region</th>
                    <th>Applications</th>
                    <th>Share</th>
                  </tr>
                </thead>
                <tbody>
                  {chartData.regionalDistribution.map((reg) => (
                    <tr key={reg.region}>
                      <td style={{ fontWeight: 600 }}>{reg.region}</td>
                      <td className="tabular-nums">{reg.count}</td>
                      <td className="tabular-nums">{reg.percentage}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="print-section-block">
            <h2 className="print-section-heading">Recent Applications</h2>
            <div className="table-scroll">
              <table className="apps-table">
                <thead>
                  <tr>
                    <th>Applicant / Enterprise</th>
                    <th>Category</th>
                    <th>Payment</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {applications.slice(0, 10).map((app) => (
                    <tr key={app.id}>
                      <td>
                        <div className="enterprise-name">{app.name}</div>
                        <div className="enterprise-sub">{app.representative.email}</div>
                      </td>
                      <td>{app.category}</td>
                      <td>{app.paymentStatus}</td>
                      <td>{app.appStatus}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
