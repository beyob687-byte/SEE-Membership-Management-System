"use client";

import { useMemo, useState } from "react";
import {
  CalendarDays,
  Download,
  Filter,
  Printer,
  RotateCcw,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  type TooltipContentProps,
} from "recharts";

import FinanceCard from "../../../components/finance/common/FinanceCard";
import {
  calculateAverageTransaction,
  calculateCollectionTrend,
  calculateFinanceCategorySummary,
  calculateMonthlyRevenue,
  calculatePaymentMethodSummary,
  calculateTotalRevenue,
} from "../../../lib/finance/calculations";
import {
  formatCurrency,
  formatDate,
  formatMonth,
  formatNumber,
} from "../../../lib/finance/formatters";

import type {
  FinanceMembershipCategoryGroup,
  FinanceTransaction,
} from "../../../types/finance/finance";

interface FinancialReportsProps {
  transactions: FinanceTransaction[];
  categoryGroups: FinanceMembershipCategoryGroup[];
  currentDate: string;
}

const paymentMethodColors: Record<string, string> = {
  "Bank Transfer": "#187F72",
  Cash: "#70A394",
  "Mobile Money": "#3E8F80",
  Other: "#A8BCB5",
};

export default function FinancialReports({
  transactions,
  categoryGroups,
  currentDate,
}: FinancialReportsProps) {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredTransactions = useMemo(
    () =>
      transactions.filter((transaction) => {
        const matchesStartDate =
          !startDate || transaction.paymentDate >= startDate;
        const matchesEndDate =
          !endDate || transaction.paymentDate <= endDate;
        const matchesCategory =
          selectedCategory === "All" ||
          transaction.mainCategory === selectedCategory;

        return matchesStartDate && matchesEndDate && matchesCategory;
      }),
    [transactions, startDate, endDate, selectedCategory]
  );

  const totalCollected = useMemo(
    () => calculateTotalRevenue(filteredTransactions),
    [filteredTransactions]
  );
  const totalTransactions = filteredTransactions.length;
  const averageTransaction =
    calculateAverageTransaction(filteredTransactions);
  const monthlyRevenue = useMemo(
    () => calculateMonthlyRevenue(filteredTransactions),
    [filteredTransactions]
  );
  const collectionTrend = useMemo(
    () => calculateCollectionTrend(monthlyRevenue),
    [monthlyRevenue]
  );
  const categorySummary = useMemo(
    () =>
      calculateFinanceCategorySummary(
        filteredTransactions,
        categoryGroups,
        selectedCategory
      ),
    [filteredTransactions, categoryGroups, selectedCategory]
  );
  const paymentMethodSummary = useMemo(
    () => calculatePaymentMethodSummary(filteredTransactions),
    [filteredTransactions]
  );

  const reportingMonth = endDate
    ? endDate.slice(0, 7)
    : currentDate.slice(0, 7);
  const monthlyCollection =
    monthlyRevenue.find((item) => item.month === reportingMonth)?.revenue ?? 0;

  function handleStartDateChange(value: string) {
    setStartDate(value);
    if (endDate && value && endDate < value) {
      setEndDate("");
    }
  }

  function clearFilters() {
    setStartDate("");
    setEndDate("");
    setSelectedCategory("All");
  }

  function exportCSV() {
    const headers = [
      "Transaction Reference",
      "Member Name",
      "Organization",
      "Main Membership Category",
      "Membership Subcategory",
      "Payment Method",
      "Payment Date",
      "Amount",
      "Currency",
    ];
    const rows = filteredTransactions.map((transaction) => [
      transaction.reference,
      transaction.memberName,
      transaction.organizationName ?? "",
      transaction.mainCategory,
      transaction.category,
      transaction.paymentMethod,
      transaction.paymentDate,
      transaction.amount,
      transaction.currency,
    ]);
    const csvContent = [
      headers.join(","),
      ...rows.map((row) =>
        row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(",")
      ),
    ].join("\n");
    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "finance-report-transactions.csv";
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <div className="finance-page-stack finance-report-page">
      <div className="finance-page-heading">
        <h1 className="finance-page-title">Financial Reports</h1>
        <p className="finance-page-description">
          Analyze collected revenue and received payment activity.
        </p>
      </div>

      <section className="finance-report-toolbar" aria-label="Report filters">
        <div className="finance-report-filter">
          <label htmlFor="finance-report-start-date">
            <CalendarDays size={15} aria-hidden="true" />
            Start Date
          </label>
          <input
            id="finance-report-start-date"
            type="date"
            value={startDate}
            onChange={(event) => handleStartDateChange(event.target.value)}
            className="finance-filter-input"
          />
        </div>

        <div className="finance-report-filter">
          <label htmlFor="finance-report-end-date">
            <CalendarDays size={15} aria-hidden="true" />
            End Date
          </label>
          <input
            id="finance-report-end-date"
            type="date"
            value={endDate}
            min={startDate || undefined}
            onChange={(event) => setEndDate(event.target.value)}
            className="finance-filter-input"
          />
        </div>

        <div className="finance-report-filter">
          <label htmlFor="finance-report-category">
            <Filter size={15} aria-hidden="true" />
            Membership Category
          </label>
          <select
            id="finance-report-category"
            value={selectedCategory}
            onChange={(event) => setSelectedCategory(event.target.value)}
            className="finance-filter-select"
          >
            <option value="All">All Categories</option>
            {categoryGroups.map((group) => (
              <option key={group.id} value={group.name}>
                {group.name}
              </option>
            ))}
          </select>
        </div>

        <div className="finance-report-toolbar-actions">
          <button
            type="button"
            onClick={clearFilters}
            className="finance-button"
          >
            <RotateCcw size={15} aria-hidden="true" />
            Clear Filters
          </button>
          <button
            type="button"
            onClick={exportCSV}
            className="finance-button finance-button-primary"
          >
            <Download size={15} aria-hidden="true" />
            Export CSV
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="finance-button"
          >
            <Printer size={15} aria-hidden="true" />
            Print Report
          </button>
        </div>
      </section>

      <section
        className="finance-report-summary-grid"
        aria-label="Financial summary"
      >
        <FinanceCard
          title="Total Collected"
          className="finance-report-summary-card"
        >
          <p className="finance-report-value">
            {formatCurrency(totalCollected)}
          </p>
        </FinanceCard>

        <FinanceCard
          title="Total Transactions"
          className="finance-report-summary-card"
        >
          <p className="finance-report-value">
            {formatNumber(totalTransactions)}
          </p>
        </FinanceCard>

        <FinanceCard
          title="Average Transaction"
          className="finance-report-summary-card"
        >
          <p className="finance-report-value">
            {formatCurrency(averageTransaction)}
          </p>
        </FinanceCard>

        <FinanceCard
          title="Monthly Collection"
          className="finance-report-summary-card"
        >
          <p className="finance-report-value">
            {formatCurrency(monthlyCollection)}
          </p>
          <p className="finance-report-period-note">
            {formatMonth(reportingMonth)}
          </p>
        </FinanceCard>
      </section>

      <div className="finance-report-section-heading">
        <div>
          <h2>Revenue Analytics</h2>
          <p>Collections by month, membership category, and payment method.</p>
        </div>
      </div>

      <section className="finance-report-chart-grid" aria-label="Revenue charts">
        <FinanceCard
          title="Monthly Revenue"
          className="finance-report-chart-card"
        >
          <div className="finance-report-chart-area">
            {monthlyRevenue.length === 0 ? (
              <ReportChartEmptyState />
            ) : (
              <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                <BarChart
                  data={monthlyRevenue}
                  margin={{ top: 12, right: 12, left: 8, bottom: 8 }}
                >
                  <CartesianGrid
                    stroke="#E1E8E4"
                    strokeDasharray="4 4"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="month"
                    tickFormatter={formatMonth}
                    tick={{ fontSize: 12, fill: "#66736B" }}
                    tickLine={false}
                    axisLine={false}
                    minTickGap={12}
                  />
                  <YAxis
                    width={100}
                    tickFormatter={(value: number) => formatCurrency(value)}
                    tick={{ fontSize: 11, fill: "#66736B" }}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip content={renderReportTooltip} />
                  <Bar
                    dataKey="revenue"
                    name="Collected"
                    fill="#187F72"
                    radius={[5, 5, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </FinanceCard>

        <FinanceCard
          title="Collection Trend"
          className="finance-report-chart-card"
        >
          <div className="finance-report-chart-area">
            {collectionTrend.length === 0 ? (
              <ReportChartEmptyState />
            ) : (
              <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                <LineChart
                  data={collectionTrend}
                  margin={{ top: 12, right: 14, left: 8, bottom: 8 }}
                >
                  <CartesianGrid
                    stroke="#E1E8E4"
                    strokeDasharray="4 4"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="month"
                    tickFormatter={formatMonth}
                    tick={{ fontSize: 12, fill: "#66736B" }}
                    tickLine={false}
                    axisLine={false}
                    minTickGap={12}
                  />
                  <YAxis
                    width={100}
                    tickFormatter={(value: number) => formatCurrency(value)}
                    tick={{ fontSize: 11, fill: "#66736B" }}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip content={renderReportTooltip} />
                  <Legend
                    wrapperStyle={{ color: "#66736B", fontSize: 12 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="monthlyCollected"
                    name="Monthly Collected"
                    stroke="#187F72"
                    strokeWidth={2.5}
                    dot={{ r: 3, fill: "#187F72" }}
                    activeDot={{ r: 5, fill: "#12695F" }}
                  />
                  <Line
                    type="monotone"
                    dataKey="cumulativeCollected"
                    name="Cumulative Collected"
                    stroke="#70A394"
                    strokeWidth={2.5}
                    strokeDasharray="5 4"
                    dot={{ r: 3, fill: "#70A394" }}
                    activeDot={{ r: 5, fill: "#FFFFFF" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            )}
          </div>
        </FinanceCard>

        <FinanceCard
          title="Revenue by Membership Category"
          className="finance-report-chart-card"
        >
          <div className="finance-report-chart-area">
            {categorySummary.length === 0 ? (
              <ReportChartEmptyState />
            ) : (
              <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                <BarChart
                  data={categorySummary}
                  layout="vertical"
                  margin={{ top: 8, right: 18, left: 8, bottom: 8 }}
                >
                  <CartesianGrid
                    stroke="#E1E8E4"
                    strokeDasharray="4 4"
                    horizontal={false}
                  />
                  <XAxis
                    type="number"
                    tickFormatter={(value: number) => formatCurrency(value)}
                    tick={{ fontSize: 11, fill: "#66736B" }}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    type="category"
                    dataKey="categoryName"
                    width={180}
                    tick={{ fontSize: 11, fill: "#66736B" }}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip content={renderReportTooltip} />
                  <Bar
                    dataKey="totalCollected"
                    name="Collected"
                    fill="#187F72"
                    radius={[0, 5, 5, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </FinanceCard>

        <FinanceCard
          title="Payment Method Distribution"
          className="finance-report-chart-card"
        >
          {paymentMethodSummary.length === 0 ? (
            <div className="finance-report-chart-area">
              <ReportChartEmptyState />
            </div>
          ) : (
            <div className="finance-report-payment-layout">
              <div className="finance-report-payment-chart">
                <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                  <PieChart>
                    <Tooltip content={renderReportTooltip} />
                    <Pie
                      data={paymentMethodSummary}
                      dataKey="totalCollected"
                      nameKey="paymentMethod"
                      innerRadius="48%"
                      outerRadius="78%"
                      paddingAngle={3}
                      stroke="#FFFFFF"
                      strokeWidth={2}
                    >
                      {paymentMethodSummary.map((item) => (
                        <Cell
                          key={item.paymentMethod}
                          fill={
                            paymentMethodColors[item.paymentMethod] ??
                            paymentMethodColors.Other
                          }
                        />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="finance-report-payment-legend">
                {paymentMethodSummary.map((item) => (
                  <div
                    key={item.paymentMethod}
                    className="finance-report-payment-legend-item"
                  >
                    <span
                      className="finance-report-payment-dot"
                      style={{
                        backgroundColor:
                          paymentMethodColors[item.paymentMethod] ??
                          paymentMethodColors.Other,
                      }}
                    />
                    <div>
                      <p>{item.paymentMethod}</p>
                      <span>
                        {formatCurrency(item.totalCollected)} ·{" "}
                        {item.percentage.toFixed(1)}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </FinanceCard>
      </section>

      <FinanceCard
        title="Category Summary"
        className="finance-report-table-card"
      >
        <div className="finance-table-scroll">
          <table className="finance-table finance-report-category-table">
            <thead>
              <tr>
                <th>Membership Category</th>
                <th className="finance-table-number">Transactions</th>
                <th className="finance-table-number">Total Collected</th>
                <th className="finance-table-number">Average Transaction</th>
              </tr>
            </thead>
            <tbody>
              {categorySummary.length === 0 ? (
                <tr>
                  <td colSpan={4} className="finance-table-empty">
                    No category summary available.
                  </td>
                </tr>
              ) : (
                categorySummary.map((item) => (
                  <tr key={item.categoryId}>
                    <td>{item.categoryName}</td>
                    <td className="finance-table-number">
                      {formatNumber(item.transactionCount)}
                    </td>
                    <td className="finance-table-number finance-table-amount">
                      {formatCurrency(item.totalCollected)}
                    </td>
                    <td className="finance-table-number">
                      {formatCurrency(item.averageTransaction)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </FinanceCard>

      <FinanceCard
        title="Received Transactions"
        className="finance-report-table-card"
      >
        <div className="finance-results-count finance-report-results-count">
          Showing {formatNumber(filteredTransactions.length)} received{" "}
          {filteredTransactions.length === 1 ? "transaction" : "transactions"}
        </div>
        <div className="finance-table-scroll">
          <table className="finance-table finance-report-transactions-table">
            <thead>
              <tr>
                <th>Transaction Reference</th>
                <th>Member Name</th>
                <th>Organization</th>
                <th>Membership Category</th>
                <th>Payment Method</th>
                <th>Payment Date</th>
                <th className="finance-table-number">Amount</th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.length === 0 ? (
                <tr>
                  <td colSpan={7} className="finance-table-empty">
                    No received transactions match the selected filters.
                  </td>
                </tr>
              ) : (
                filteredTransactions.map((transaction) => (
                  <tr key={transaction.id}>
                    <td className="finance-table-reference">
                      {transaction.reference}
                    </td>
                    <td>{transaction.memberName}</td>
                    <td>{transaction.organizationName || "—"}</td>
                    <td>
                      <div className="finance-report-category-cell">
                        <span>{transaction.mainCategory}</span>
                        <span>{transaction.category}</span>
                      </div>
                    </td>
                    <td>{transaction.paymentMethod}</td>
                    <td className="finance-table-muted">
                      {formatDate(transaction.paymentDate)}
                    </td>
                    <td className="finance-table-number finance-table-amount">
                      {formatCurrency(transaction.amount)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </FinanceCard>
    </div>
  );
}

function ReportChartEmptyState() {
  return (
    <div className="finance-report-chart-empty">
      <p>No received transaction data for these filters.</p>
    </div>
  );
}

function renderReportTooltip({
  active,
  payload,
  label,
}: TooltipContentProps) {
  if (!active || payload.length === 0) {
    return null;
  }

  const title =
    label === undefined
      ? String(payload[0].name ?? "")
      : formatMonth(String(label));

  return (
    <div className="finance-chart-tooltip">
      <p className="finance-chart-tooltip-label">{title}</p>
      {payload.map((item, index) => (
        <p
          key={String(item.dataKey ?? item.name ?? index)}
          className="finance-chart-tooltip-value"
        >
          {item.name ? `${String(item.name)}: ` : ""}
          {formatCurrency(Number(item.value ?? 0))}
        </p>
      ))}
    </div>
  );
}
