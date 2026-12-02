
"use client";

import { useMemo, useState } from "react";
import { CalendarDays, Wallet } from "lucide-react";

import FinanceCard from "../common/FinanceCard";
import {
  formatCurrency,
  formatDate,
} from "../../../lib/finance/formatters";

interface RevenueTransaction {
  id: string;
  reference: string;
  memberName: string;
  category: string;
  paymentDate: string;
  amount: number;
}

interface RevenueReportProps {
  transactions: RevenueTransaction[];
}

export default function RevenueReport({
  transactions,
}: RevenueReportProps) {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const filteredTransactions = useMemo(() => {
    return transactions.filter((transaction) => {
      const matchesStart =
        !startDate || transaction.paymentDate >= startDate;

      const matchesEnd =
        !endDate || transaction.paymentDate <= endDate;

      return matchesStart && matchesEnd;
    });
  }, [transactions, startDate, endDate]);

  const totalRevenue = filteredTransactions.reduce(
    (total, transaction) => total + transaction.amount,
    0
  );

  return (
    <div className="finance-page-stack">
      <div className="finance-page-heading">
        <h2 className="finance-page-title">
          Revenue Report
        </h2>

        <p className="finance-page-description">
          Review money received within a selected date range.
        </p>
      </div>

      <FinanceCard title="Select Report Period">
        <div className="finance-date-filters">
          <div className="finance-filter-field">
            <label>
              Start Date
            </label>

            <input
              type="date"
              value={startDate}
              max={endDate || undefined}
              onChange={(event) => setStartDate(event.target.value)}
              className="finance-filter-input"
            />
          </div>

          <div className="finance-filter-field">
            <label>
              End Date
            </label>

            <input
              type="date"
              value={endDate}
              min={startDate || undefined}
              onChange={(event) => setEndDate(event.target.value)}
              className="finance-filter-input"
            />
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setStartDate("");
            setEndDate("");
          }}
          className="finance-text-button"
        >
          Clear date range
        </button>
      </FinanceCard>

      <div className="finance-period-summary">
        <div className="finance-period-summary-top">
          <div className="finance-period-summary-icon">
            <Wallet size={22} aria-hidden="true" />
          </div>

          <div>
            <p className="finance-period-summary-label">
              Revenue Received
            </p>

            <h3 className="finance-period-summary-value">
              {formatCurrency(totalRevenue)}
            </h3>
          </div>
        </div>

        <div className="finance-period-summary-range">
          <CalendarDays size={16} aria-hidden="true" />
          {startDate || "Beginning"} — {endDate || "Today"}
        </div>
      </div>

      <FinanceCard title="Revenue Transactions">
        {filteredTransactions.length === 0 ? (
          <p className="finance-report-empty">
            No received transactions found for this period.
          </p>
        ) : (
          <div className="finance-table-scroll">
            <table className="finance-table finance-report-table">
              <thead>
                <tr>
                  <th>Reference</th>
                  <th>Member</th>
                  <th>Category</th>
                  <th>Date</th>
                  <th className="finance-table-number">
                    Amount
                  </th>
                </tr>
              </thead>

              <tbody>
                {filteredTransactions.map((transaction) => (
                  <tr
                    key={transaction.id}
                  >
                    <td className="finance-table-reference">
                      {transaction.reference}
                    </td>

                    <td>
                      {transaction.memberName}
                    </td>

                    <td>
                      {transaction.category}
                    </td>

                    <td className="finance-table-muted">
                      {formatDate(transaction.paymentDate)}
                    </td>

                    <td className="finance-table-number finance-table-amount">
                      {formatCurrency(transaction.amount)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </FinanceCard>
    </div>
  );
}
