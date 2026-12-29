"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, RefreshCw, Trash2 } from "lucide-react";

import { useAuth } from "@/components/AuthProvider";
import { ApiError } from "@/lib/api";
import {
  createExpense,
  deleteExpense,
  fetchAllPayments,
  fetchExpenses,
  type BackendExpense,
} from "@/lib/admin-api";
import { fetchMembershipTypes, type BackendMembershipType } from "@/lib/membership";
import { ROUTES } from "@/lib/routes";
import type { BackendPayment } from "@/types/profile";

import FinanceCard from "../components/finance/common/FinanceCard";
import FinanceLoading from "../components/finance/common/FinanceLoading";
import ExpenseReport from "../components/finance/reports/ExpenseReport";
import FinancialReports from "../components/finance/reports/FinancialReports";
import {
  mapBackendExpenses,
  mapMembershipsToCategoryGroups,
  mapPaymentsToTransactions,
} from "../lib/finance/liveFinanceMapper";

export default function FinanceReportsPage() {
  const router = useRouter();
  const { logout } = useAuth();

  const [activeTab, setActiveTab] = useState<"revenue" | "expenses">("revenue");
  const [payments, setPayments] = useState<BackendPayment[]>([]);
  const [memberships, setMemberships] = useState<BackendMembershipType[]>([]);
  const [expenses, setExpenses] = useState<BackendExpense[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Add expense form state
  const [expDesc, setExpDesc] = useState("");
  const [expCategory, setExpCategory] = useState("Operations");
  const [expAmount, setExpAmount] = useState("");
  const [expDate, setExpDate] = useState(() =>
    new Date().toISOString().slice(0, 10)
  );
  const [savingExpense, setSavingExpense] = useState(false);
  const [expenseFeedback, setExpenseFeedback] = useState<string | null>(null);

  const loadReports = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [pay, mem, exp] = await Promise.all([
        fetchAllPayments(),
        fetchMembershipTypes(),
        fetchExpenses().catch(() => [] as BackendExpense[]),
      ]);
      setPayments(pay);
      setMemberships(mem);
      setExpenses(exp);
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        logout();
        router.replace(ROUTES.LOGIN);
        return;
      }
      setError(
        err instanceof ApiError
          ? err.message
          : "Could not load financial reports from the backend."
      );
    } finally {
      setLoading(false);
    }
  }, [logout, router]);

  useEffect(() => {
    let active = true;
    Promise.all([
      fetchAllPayments(),
      fetchMembershipTypes(),
      fetchExpenses().catch(() => [] as BackendExpense[]),
    ])
      .then(([pay, mem, exp]) => {
        if (!active) return;
        setPayments(pay);
        setMemberships(mem);
        setExpenses(exp);
      })
      .catch((err) => {
        if (!active) return;
        if (err instanceof ApiError && err.status === 401) {
          logout();
          router.replace(ROUTES.LOGIN);
          return;
        }
        setError(
          err instanceof ApiError
            ? err.message
            : "Could not load financial reports from the backend."
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [logout, router]);

  const transactions = useMemo(
    () => mapPaymentsToTransactions(payments),
    [payments]
  );

  const categoryGroups = useMemo(
    () => mapMembershipsToCategoryGroups(memberships),
    [memberships]
  );

  const mappedExpenses = useMemo(
    () => mapBackendExpenses(expenses),
    [expenses]
  );

  const currentDate = useMemo(() => new Date().toISOString().slice(0, 10), []);

  const handleAddExpense = async (e: React.FormEvent) => {
    e.preventDefault();
    const amountNum = Number(expAmount);
    if (!expDesc.trim() || !Number.isFinite(amountNum) || amountNum <= 0) {
      setExpenseFeedback("Please enter a description and a positive amount.");
      return;
    }

    setSavingExpense(true);
    setExpenseFeedback(null);
    try {
      const created = await createExpense({
        description: expDesc.trim(),
        category: expCategory.trim() || "Operations",
        amount: amountNum,
        expense_date: expDate,
      });
      setExpenses((prev) => [created, ...prev]);
      setExpDesc("");
      setExpAmount("");
      setExpenseFeedback("Expense recorded in PostgreSQL.");
    } catch (err) {
      setExpenseFeedback(
        err instanceof ApiError ? err.message : "Failed to record expense."
      );
    } finally {
      setSavingExpense(false);
    }
  };

  const handleDeleteExpense = async (id: string) => {
    setExpenseFeedback(null);
    try {
      await deleteExpense(id);
      setExpenses((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      setExpenseFeedback(
        err instanceof ApiError ? err.message : "Failed to delete expense."
      );
    }
  };

  return (
    <div className="finance-page-stack">
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 12,
          flexWrap: "wrap",
        }}
      >
        <div style={{ display: "flex", gap: 8 }}>
          <button
            type="button"
            className="finance-button"
            style={
              activeTab === "revenue"
                ? { background: "#065f46", color: "#ffffff", borderColor: "#065f46" }
                : undefined
            }
            onClick={() => setActiveTab("revenue")}
          >
            Revenue Reports
          </button>
          <button
            type="button"
            className="finance-button"
            style={
              activeTab === "expenses"
                ? { background: "#065f46", color: "#ffffff", borderColor: "#065f46" }
                : undefined
            }
            onClick={() => setActiveTab("expenses")}
          >
            Expense Reports ({expenses.length})
          </button>
        </div>

        <button
          type="button"
          className="finance-button"
          onClick={() => void loadReports()}
          disabled={loading}
        >
          <RefreshCw
            size={15}
            aria-hidden="true"
            className={loading ? "animate-spin" : ""}
          />
          <span>Refresh</span>
        </button>
      </div>

      {error && (
        <div
          className="finance-card"
          style={{
            borderColor: "#fecaca",
            background: "#fef2f2",
            color: "#991b1b",
            padding: "14px 18px",
          }}
        >
          {error}
        </div>
      )}

      {loading ? (
        <FinanceLoading />
      ) : activeTab === "revenue" ? (
        <FinancialReports
          transactions={transactions}
          categoryGroups={categoryGroups}
          currentDate={currentDate}
        />
      ) : (
        <div className="finance-page-stack">
          <FinanceCard title="Record Organizational Expense">
            {expenseFeedback && (
              <p
                style={{
                  fontSize: 13,
                  color: "#065f46",
                  fontWeight: 500,
                  marginBottom: 10,
                }}
              >
                {expenseFeedback}
              </p>
            )}
            <form
              onSubmit={handleAddExpense}
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))",
                gap: 10,
                alignItems: "end",
              }}
            >
              <div className="finance-filter-field">
                <label htmlFor="exp-desc">Description</label>
                <input
                  id="exp-desc"
                  type="text"
                  required
                  className="finance-filter-input"
                  placeholder="e.g. Annual Forum Venue"
                  value={expDesc}
                  onChange={(e) => setExpDesc(e.target.value)}
                />
              </div>

              <div className="finance-filter-field">
                <label htmlFor="exp-cat">Category</label>
                <select
                  id="exp-cat"
                  className="finance-filter-input"
                  value={expCategory}
                  onChange={(e) => setExpCategory(e.target.value)}
                >
                  <option value="Operations">Operations</option>
                  <option value="Events & Workshops">Events &amp; Workshops</option>
                  <option value="Technology">Technology</option>
                  <option value="Staff & Admin">Staff &amp; Admin</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="finance-filter-field">
                <label htmlFor="exp-amt">Amount (ETB)</label>
                <input
                  id="exp-amt"
                  type="number"
                  min={1}
                  step="0.01"
                  required
                  className="finance-filter-input"
                  placeholder="0.00"
                  value={expAmount}
                  onChange={(e) => setExpAmount(e.target.value)}
                />
              </div>

              <div className="finance-filter-field">
                <label htmlFor="exp-date">Date</label>
                <input
                  id="exp-date"
                  type="date"
                  required
                  className="finance-filter-input"
                  value={expDate}
                  onChange={(e) => setExpDate(e.target.value)}
                />
              </div>

              <button
                type="submit"
                className="finance-button"
                disabled={savingExpense}
                style={{
                  background: "#065f46",
                  color: "#ffffff",
                  borderColor: "#065f46",
                  justifyContent: "center",
                }}
              >
                <Plus size={15} aria-hidden="true" />
                <span>{savingExpense ? "Saving..." : "Add Expense"}</span>
              </button>
            </form>
          </FinanceCard>

          <ExpenseReport expenses={mappedExpenses} />

          {expenses.length > 0 && (
            <FinanceCard title="Manage Recorded Expenses">
              <div className="finance-table-wrapper">
                <table className="finance-table">
                  <thead>
                    <tr>
                      <th>Description</th>
                      <th>Category</th>
                      <th>Date</th>
                      <th>Amount</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {expenses.map((exp) => (
                      <tr key={exp.id}>
                        <td>{exp.description}</td>
                        <td>{exp.category}</td>
                        <td>{(exp.expense_date || "").slice(0, 10)}</td>
                        <td>{Number(exp.amount).toLocaleString()} ETB</td>
                        <td>
                          <button
                            type="button"
                            className="finance-button"
                            style={{ color: "#b91c1c" }}
                            onClick={() => void handleDeleteExpense(exp.id)}
                          >
                            <Trash2 size={14} aria-hidden="true" />
                            <span>Delete</span>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </FinanceCard>
          )}
        </div>
      )}
    </div>
  );
}
