    "use client";

    import React, { useState } from "react";
    import { TrendingUp, MoreHorizontal } from "lucide-react";
    import {
    ResponsiveContainer,
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    PieChart,
    Pie,
    Cell,
    BarChart,
    Bar,
    } from "recharts";

    interface MonthlyPoint {
    month: string;
    newReg: number;
    renewals: number;
    }

    interface CategoryItem {
    name: string;
    percentage: number;
    count: number;
    color: string;
    }

    interface RegionItem {
    region: string;
    count: number;
    percentage: number;
    }

    interface ChartsProps {
    activity: {
        totalApplications: number;
        growthRate: string;
        monthly: MonthlyPoint[];
    };
    categories: {
        totalMembers: number;
        items: CategoryItem[];
    };
    regions: RegionItem[];
    }

    interface CustomTooltipProps {
    active?: boolean;
    payload?: Array<{
        name?: string;
        value?: number;
        color?: string;
        payload?: Record<string, unknown>;
    }>;
    label?: string;
    }

    function ActivityTooltip({ active, payload, label }: CustomTooltipProps) {
    if (!active || !payload || payload.length === 0) return null;

    return (
        <div
        style={{
            background: "#ffffff",
            border: "1px solid #e2e8f0",
            borderRadius: 10,
            padding: "10px 14px",
            boxShadow: "0 8px 20px rgba(15, 23, 42, 0.08)",
            fontSize: 12.5,
        }}
        >
        <div style={{ fontWeight: 700, color: "#0f172a", marginBottom: 6 }}>
            {label}
        </div>
        {payload.map((entry) => (
            <div
            key={entry.name}
            style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 16,
                marginTop: 3,
                color: "#334155",
            }}
            >
            <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span
                style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    background: entry.color,
                    display: "inline-block",
                }}
                />
                {entry.name}
            </span>
            <strong className="tabular-nums" style={{ color: "#0f172a" }}>
                {entry.value}
            </strong>
            </div>
        ))}
        </div>
    );
    }

    function RegionTooltip({ active, payload }: CustomTooltipProps) {
    if (!active || !payload || payload.length === 0) return null;
    const item = payload[0].payload as unknown as RegionItem;

    return (
        <div
        style={{
            background: "#ffffff",
            border: "1px solid #e2e8f0",
            borderRadius: 10,
            padding: "9px 13px",
            boxShadow: "0 8px 20px rgba(15, 23, 42, 0.08)",
            fontSize: 12.5,
        }}
        >
        <div style={{ fontWeight: 700, color: "#0f172a" }}>{item.region}</div>
        <div style={{ color: "#475569", marginTop: 3 }} className="tabular-nums">
            <strong style={{ color: "#065f46" }}>{item.count}</strong> members (
            {item.percentage}%)
        </div>
        </div>
    );
    }

    export default function DashboardCharts({
    activity,
    categories,
    regions,
    }: ChartsProps) {
    const [timeframe, setTimeframe] = useState<"12m" | "6m">("12m");
    const [activeCategoryIdx, setActiveCategoryIdx] = useState<number | null>(
        null
    );

    const visibleMonths =
        timeframe === "6m" ? activity.monthly.slice(-6) : activity.monthly;

    const formattedRegions = regions.map((r) => ({
        ...r,
        shortRegion: r.region.split(" ")[0],
    }));

    const activeCategory =
        activeCategoryIdx !== null ? categories.items[activeCategoryIdx] : null;

    return (
        <section className="analytics-stack">
        <div className="panel-card">
            <div className="panel-header">
            <div>
                <h2 className="panel-title">Membership activity</h2>
                <p className="panel-subtitle">
                Registration and renewal trends over time
                </p>
            </div>
            <select
                className="period-select"
                value={timeframe}
                onChange={(e) => setTimeframe(e.target.value as "12m" | "6m")}
                aria-label="Select timeframe"
            >
                <option value="12m">Last 12 months</option>
                <option value="6m">Last 6 months</option>
            </select>
            </div>

            <div className="chart-legend-row">
            <div className="legend-items">
                <span>
                <i className="legend-dot" style={{ background: "#065f46" }} />
                New registrations
                </span>
                <span>
                <i className="legend-dot" style={{ background: "#34d399" }} />
                Completed renewals
                </span>
            </div>

            <div className="total-apps-stat tabular-nums">
                <strong>{activity.totalApplications.toLocaleString()}</strong>
                applications
            </div>
            </div>

            <div style={{ width: "100%", height: 230, marginTop: 8 }}>
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                data={visibleMonths}
                margin={{ top: 10, right: 12, left: -20, bottom: 0 }}
                >
                <defs>
                    <linearGradient id="newRegFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#065f46" stopOpacity={0.28} />
                    <stop offset="100%" stopColor="#065f46" stopOpacity={0.01} />
                    </linearGradient>
                    <linearGradient id="renewalFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#34d399" stopOpacity={0.24} />
                    <stop offset="100%" stopColor="#34d399" stopOpacity={0.01} />
                    </linearGradient>
                </defs>

                <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#f1f5f9"
                />
                <XAxis
                    dataKey="month"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#64748b", fontSize: 12 }}
                    dy={6}
                />
                <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#94a3b8", fontSize: 11.5 }}
                />
                <Tooltip
                    content={<ActivityTooltip />}
                    cursor={{ stroke: "#cbd5e1", strokeWidth: 1.5 }}
                />
                <Area
                    type="monotone"
                    dataKey="renewals"
                    name="Completed renewals"
                    stroke="#34d399"
                    strokeWidth={2.5}
                    fill="url(#renewalFill)"
                    activeDot={{ r: 5, strokeWidth: 2, stroke: "#ffffff" }}
                    animationDuration={700}
                />
                <Area
                    type="monotone"
                    dataKey="newReg"
                    name="New registrations"
                    stroke="#065f46"
                    strokeWidth={2.75}
                    fill="url(#newRegFill)"
                    activeDot={{ r: 5.5, strokeWidth: 2, stroke: "#ffffff" }}
                    animationDuration={700}
                />
                </AreaChart>
            </ResponsiveContainer>
            </div>

            <div className="chart-bottom-note">
            <span className="growth-pill">
                <TrendingUp
                size={13}
                style={{ verticalAlign: "middle", marginRight: 4 }}
                />
                {activity.growthRate} growth in memberships
            </span>
            <span>Compared to last year</span>
            </div>
        </div>

        <div className="charts-row-2">
            <div className="panel-card">
            <div className="panel-header">
                <div>
                <h2 className="panel-title">Member categories</h2>
                <p className="panel-subtitle">Distribution by membership type</p>
                </div>
                <MoreHorizontal size={18} color="#94a3b8" />
            </div>

            <div className="donut-wrapper">
                <div
                className="donut-svg-box"
                style={{ width: 170, height: 170, position: "relative" }}
                >
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                    <Pie
                        data={categories.items}
                        dataKey="count"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        innerRadius={52}
                        outerRadius={72}
                        paddingAngle={3}
                        cornerRadius={5}
                        stroke="none"
                        onMouseEnter={(_, index) => setActiveCategoryIdx(index)}
                        onMouseLeave={() => setActiveCategoryIdx(null)}
                        animationDuration={650}
                    >
                        {categories.items.map((cat, idx) => (
                        <Cell
                            key={cat.name}
                            fill={cat.color}
                            opacity={
                            activeCategoryIdx === null ||
                            activeCategoryIdx === idx
                                ? 1
                                : 0.45
                            }
                            style={{
                            cursor: "pointer",
                            transition: "opacity 180ms ease",
                            }}
                        />
                        ))}
                    </Pie>
                    </PieChart>
                </ResponsiveContainer>

                <div className="donut-center-label">
                    <span className="donut-center-num tabular-nums">
                    {activeCategory
                        ? activeCategory.count.toLocaleString()
                        : categories.totalMembers.toLocaleString()}
                    </span>
                    <span className="donut-center-sub">
                    {activeCategory ? `${activeCategory.percentage}%` : "members"}
                    </span>
                </div>
                </div>

                <div className="donut-legend-list">
                {categories.items.map((cat, idx) => (
                    <div
                    key={cat.name}
                    className="donut-legend-row"
                    onMouseEnter={() => setActiveCategoryIdx(idx)}
                    onMouseLeave={() => setActiveCategoryIdx(null)}
                    style={{
                        cursor: "pointer",
                        opacity:
                        activeCategoryIdx === null || activeCategoryIdx === idx
                            ? 1
                            : 0.55,
                        transition: "opacity 150ms ease",
                    }}
                    >
                    <div className="donut-legend-left">
                        <span
                        className="legend-dot"
                        style={{ background: cat.color }}
                        />
                        <span>{cat.name}</span>
                    </div>
                    <span className="donut-pct tabular-nums">
                        {cat.percentage}%
                    </span>
                    </div>
                ))}
                </div>
            </div>
            </div>

            <div className="panel-card">
            <div className="panel-header">
                <div>
                <h2 className="panel-title">Regional distribution</h2>
                <p className="panel-subtitle">
                    Active enterprises across Ethiopia
                </p>
                </div>
                <span className="total-apps-stat tabular-nums">
                <strong>{categories.totalMembers.toLocaleString()}</strong> total
                </span>
            </div>

            <div style={{ width: "100%", height: 195, marginTop: 8 }}>
                <ResponsiveContainer width="100%" height="100%">
                <BarChart
                    data={formattedRegions}
                    margin={{ top: 14, right: 8, left: -24, bottom: 0 }}
                >
                    <defs>
                    <linearGradient id="regionBarGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#065f46" stopOpacity={0.95} />
                        <stop offset="100%" stopColor="#10b981" stopOpacity={0.75} />
                    </linearGradient>
                    </defs>
                    <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#f1f5f9"
                    />
                    <XAxis
                    dataKey="shortRegion"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#64748b", fontSize: 12 }}
                    />
                    <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#94a3b8", fontSize: 11.5 }}
                    />
                    <Tooltip
                    content={<RegionTooltip />}
                    cursor={{ fill: "#f8fafc", radius: 8 }}
                    />
                    <Bar
                    dataKey="count"
                    fill="url(#regionBarGrad)"
                    radius={[8, 8, 2, 2]}
                    maxBarSize={38}
                    animationDuration={700}
                    />
                </BarChart>
                </ResponsiveContainer>
            </div>
            </div>
        </div>
        </section>
    );
    }