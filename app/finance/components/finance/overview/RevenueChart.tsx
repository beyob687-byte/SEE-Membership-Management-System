"use client";

import { useState } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  type TooltipContentProps,
} from "recharts";

import FinanceCard from "../common/FinanceCard";
import { formatCurrency, formatMonth } from "../../../lib/finance/formatters";

interface RevenueChartProps {
  data: {
    month: string;
    revenue: number;
  }[];
}

type RevenuePeriod = "3M" | "6M" | "1Y";

const periodMonths: Record<RevenuePeriod, number> = {
  "3M": 3,
  "6M": 6,
  "1Y": 12,
};

export default function RevenueChart({ data }: RevenueChartProps) {
  const [selectedPeriod, setSelectedPeriod] =
    useState<RevenuePeriod>("6M");
  const chartData = getRevenueForPeriod(
    data,
    periodMonths[selectedPeriod]
  );
  const hasData = data.length > 0;

  return (
    <FinanceCard>
      <div className="finance-chart-header">
        <h2 className="finance-card-title">Monthly Revenue</h2>
        <div
          className="finance-chart-periods"
          role="group"
          aria-label="Revenue chart time range"
        >
          {(Object.keys(periodMonths) as RevenuePeriod[]).map((period) => (
            <button
              key={period}
              type="button"
              className={`finance-chart-period-button${
                selectedPeriod === period
                  ? " finance-chart-period-button-active"
                  : ""
              }`}
              aria-label={`Last ${periodMonths[period]} months`}
              aria-pressed={selectedPeriod === period}
              onClick={() => setSelectedPeriod(period)}
            >
              {period}
            </button>
          ))}
        </div>
      </div>
      <div className="finance-chart-plot">
        {!hasData ? (
          <div className="finance-chart-empty">
            <p>No revenue data available yet.</p>
            <p className="finance-chart-empty-note">
              Revenue data will appear here when payments are recorded.
            </p>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%" minWidth={0}>
            <AreaChart
              data={chartData}
              margin={{
                top: 15,
                right: 12,
                left: 8,
                bottom: 5,
              }}
            >
              <defs>
                <linearGradient
                  id="financeRevenueGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="0%"
                    stopColor="#187F72"
                    stopOpacity={0.22}
                  />

                  <stop
                    offset="100%"
                    stopColor="#187F72"
                    stopOpacity={0.01}
                  />
                </linearGradient>
              </defs>

              <CartesianGrid
                stroke="#E1E8E4"
                strokeDasharray="4 4"
                vertical={false}
              />

              <XAxis
                dataKey="month"
                stroke="#66736B"
                tickLine={false}
                axisLine={false}
                tick={{ fontSize: 12, fill: "#66736B" }}
                tickFormatter={formatMonth}
                tickMargin={12}
                minTickGap={12}
              />

              <YAxis
                width={108}
                stroke="#66736B"
                tickLine={false}
                axisLine={false}
                tick={{ fontSize: 11, fill: "#66736B" }}
                tickFormatter={(value: number) =>
                  formatCurrency(value)
                }
              />

              <Tooltip
                cursor={{
                  stroke: "#66736B",
                  strokeDasharray: "4 4",
                }}
                content={renderRevenueTooltip}
              />

              <Area
                type="monotone"
                dataKey="revenue"
                name="Revenue"
                stroke="#187F72"
                strokeWidth={3}
                fill="url(#financeRevenueGradient)"
                fillOpacity={1}
                activeDot={{
                  r: 6,
                  fill: "#12695F",
                  stroke: "#FFFFFF",
                  strokeWidth: 2,
                }}
                dot={{
                  r: 3,
                  fill: "#187F72",
                  stroke: "#FFFFFF",
                  strokeWidth: 1,
                }}
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </FinanceCard>
  );
}

function getRevenueForPeriod(
  data: RevenueChartProps["data"],
  monthsToShow: number
) {
  const revenueByMonth = new Map<string, number>();

  data.forEach(({ month, revenue }) => {
    revenueByMonth.set(
      month,
      (revenueByMonth.get(month) ?? 0) + revenue
    );
  });

  const latestMonth = Array.from(revenueByMonth.keys()).sort().at(-1);

  if (!latestMonth) {
    return [];
  }

  const [latestYear, latestMonthNumber] = latestMonth
    .split("-")
    .map(Number);
  const latestMonthIndex = latestYear * 12 + latestMonthNumber - 1;

  return Array.from({ length: monthsToShow }, (_, index) => {
    const monthIndex = latestMonthIndex - monthsToShow + index + 1;
    const year = Math.floor(monthIndex / 12);
    const month = String((monthIndex % 12) + 1).padStart(2, "0");
    const monthKey = `${year}-${month}`;

    return {
      month: monthKey,
      revenue: revenueByMonth.get(monthKey) ?? 0,
    };
  });
}

function renderRevenueTooltip({
  active,
  payload,
  label,
}: TooltipContentProps) {
  if (!active || !payload.length || label === undefined) {
    return null;
  }

  const revenue = Number(payload[0].value);

  return (
    <div className="finance-chart-tooltip">
      <p className="finance-chart-tooltip-label">
        {formatMonth(String(label))}
      </p>
      <p className="finance-chart-tooltip-value">
        {formatCurrency(revenue)}
      </p>
    </div>
  );
}