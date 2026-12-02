
"use client";

import { useMemo, useState } from "react";
import { Wallet, CalendarDays } from "lucide-react";

import FinanceCard from "../common/FinanceCard";
import FinanceEmptyState from "../common/FinanceEmptyState";
import {
  formatCurrency,
  formatDate,
} from "../../../lib/finance/formatters";

export interface FinanceExpenseRecord {
  id: string;
  description: string;
  category: string;
  amount: number;
  expenseDate: string;
}

interface ExpenseReportProps {
  expenses: FinanceExpenseRecord[];
}

export default function ExpenseReport({
  expenses,
}: ExpenseReportProps) {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const filteredExpenses = useMemo(() => {
    return expenses.filter((expense) => {
      const matchesStart =
        !startDate || expense.expenseDate >= startDate;

      const matchesEnd =
        !endDate || expense.expenseDate <= endDate;

      return matchesStart && matchesEnd;
    });
  }, [expenses, startDate, endDate]);

  const totalExpenses = filteredExpenses.reduce(
    (total, expense) => total + expense.amount,
    0
  );

  return (
    <div className="finance-page-stack">
      <div className="finance-page-heading">
        <h2 className="finance-page-title">
          Expense Report
        </h2>

        <p className="finance-page-description">
          Review recorded organizational expenses.
        </p>
      </div>

      <FinanceCard title="Select Expense Period">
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
              Total Expenses
            </p>

            <h3 className="finance-period-summary-value">
              {formatCurrency(totalExpenses)}
            </h3>
          </div>
        </div>

        <div className="finance-period-summary-range">
          <CalendarDays size={16} aria-hidden="true" />
          {startDate || "Beginning"} — {endDate || "Today"}
        </div>
      </div>

      <FinanceCard title="Expense Records">
        {filteredExpenses.length === 0 ? (
          <FinanceEmptyState
            title="No expenses recorded"
            description="Recorded organizational expenses will appear here."
          />
        ) : (
          <div className="finance-table-scroll">
            <table className="finance-table finance-report-table">
              <thead>
                <tr>
                  <th>Description</th>
                  <th>Category</th>
                  <th>Date</th>
                  <th className="finance-table-number">
                    Amount
                  </th>
                </tr>
              </thead>

              <tbody>
                {filteredExpenses.map((expense) => (
                  <tr
                    key={expense.id}
                  >
                    <td>
                      {expense.description}
                    </td>

                    <td>
                      {expense.category}
                    </td>

                    <td className="finance-table-muted">
                      {formatDate(expense.expenseDate)}
                    </td>

                    <td className="finance-table-number finance-table-amount">
                      {formatCurrency(expense.amount)}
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
