"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, Clock3, RefreshCw, ShieldCheck } from "lucide-react";

import { useAuth } from "@/components/AuthProvider";
import { ApiError } from "@/lib/api";
import {
  confirmManualPayment,
  fetchAdminApplications,
  fetchAllPayments,
  setApplicationFee,
} from "@/lib/admin-api";
import { fetchMembershipTypes, type BackendMembershipType } from "@/lib/membership";
import { ROUTES } from "@/lib/routes";
import type { BackendApplication, BackendPayment } from "@/types/profile";

import FinanceCard from "../components/finance/common/FinanceCard";
import FinanceLoading from "../components/finance/common/FinanceLoading";
import TransactionsPage from "../components/finance/transactions/TransactionsPage";
import { formatCurrency, formatDate } from "../lib/finance/formatters";
import {
  getApprovedAppsNeedingFee,
  mapMembershipsToCategoryGroups,
  mapPaymentsToTransactions,
} from "../lib/finance/liveFinanceMapper";

export default function FinanceTransactionsPage() {
  const router = useRouter();
  const { logout } = useAuth();

  const [payments, setPayments] = useState<BackendPayment[]>([]);
  const [memberships, setMemberships] = useState<BackendMembershipType[]>([]);
  const [applications, setApplications] = useState<BackendApplication[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Manual confirmation state per pending payment
  const [methodById, setMethodById] = useState<Record<string, string>>({});
  const [refById, setRefById] = useState<Record<string, string>>({});
  const [busyId, setBusyId] = useState<string | null>(null);
  const [actionMsg, setActionMsg] = useState<string | null>(null);

  // Custom fee / waiver state per approved application without payment
  const [feeByAppId, setFeeByAppId] = useState<Record<string, string>>({});
  const [noteByAppId, setNoteByAppId] = useState<Record<string, string>>({});
  const [waiveByAppId, setWaiveByAppId] = useState<Record<string, boolean>>({});

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [pay, mem, apps] = await Promise.all([
        fetchAllPayments(),
        fetchMembershipTypes(),
        fetchAdminApplications(),
      ]);
      setPayments(pay);
      setMemberships(mem);
      setApplications(apps);
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        logout();
        router.replace(ROUTES.LOGIN);
        return;
      }
      setError(
        err instanceof ApiError
          ? err.message
          : "Could not load transactions from the backend."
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
      fetchAdminApplications(),
    ])
      .then(([pay, mem, apps]) => {
        if (!active) return;
        setPayments(pay);
        setMemberships(mem);
        setApplications(apps);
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
            : "Could not load transactions from the backend."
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

  const pendingPayments = useMemo(
    () =>
      payments.filter((p) => (p.status || "").toLowerCase() === "pending"),
    [payments]
  );

  const appsNeedingFee = useMemo(
    () => getApprovedAppsNeedingFee(applications),
    [applications]
  );

  const handleConfirmPayment = async (payment: BackendPayment) => {
    const method = methodById[payment.id] || "Bank Transfer";
    const reference = (refById[payment.id] || "").trim();
    if (!reference) {
      setActionMsg("Please enter a bank/cash receipt reference before confirming.");
      return;
    }

    setBusyId(payment.id);
    setActionMsg(null);
    try {
      await confirmManualPayment(payment.id, { method, reference });
      setActionMsg(
        `Payment confirmed (${method} · ${reference}). Certificate issued.`
      );
      await loadData();
    } catch (err) {
      setActionMsg(
        err instanceof ApiError ? err.message : "Failed to confirm payment."
      );
    } finally {
      setBusyId(null);
    }
  };

  const handleSetFee = async (app: BackendApplication) => {
    const waive = Boolean(waiveByAppId[app.id]);
    const amount = waive ? 0 : Number(feeByAppId[app.id] ?? 0);
    if (!Number.isFinite(amount) || amount < 0) {
      setActionMsg("Please enter a valid non-negative ETB amount.");
      return;
    }

    setBusyId(app.id);
    setActionMsg(null);
    try {
      await setApplicationFee(app.id, {
        amount,
        waive_immediately: waive,
        ...(noteByAppId[app.id]?.trim()
          ? { note: noteByAppId[app.id].trim() }
          : {}),
      });
      setActionMsg(
        waive
          ? `Fee waived for ${app.full_name}. Certificate issued.`
          : `Custom fee (${formatCurrency(amount)}) assigned to ${app.full_name}.`
      );
      await loadData();
    } catch (err) {
      setActionMsg(
        err instanceof ApiError ? err.message : "Failed to set application fee."
      );
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="finance-page-stack">
      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          alignItems: "center",
          gap: 10,
        }}
      >
        <button
          type="button"
          className="finance-button"
          onClick={() => void loadData()}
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

      {actionMsg && (
        <div
          className="finance-card"
          style={{
            borderColor: "#a7f3d0",
            background: "#ecfdf5",
            color: "#065f46",
            padding: "12px 16px",
            fontSize: 13.5,
            fontWeight: 500,
          }}
        >
          {actionMsg}
        </div>
      )}

      {loading ? (
        <FinanceLoading />
      ) : (
        <>
          <TransactionsPage
            transactions={transactions}
            categoryGroups={categoryGroups}
          />

          <FinanceCard
            title={`Pending Payments — Manual Confirmation (${pendingPayments.length})`}
          >
            {pendingPayments.length === 0 ? (
              <p style={{ fontSize: 13.5, color: "#64748b", margin: 0 }}>
                All pending payments have been settled.
              </p>
            ) : (
              <div className="finance-table-wrapper">
                <table className="finance-table">
                  <thead>
                    <tr>
                      <th>Applicant</th>
                      <th>Category</th>
                      <th>Amount</th>
                      <th>Created</th>
                      <th>Method</th>
                      <th>Receipt / Ref</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pendingPayments.map((p) => (
                      <tr key={p.id}>
                        <td>{p.applications?.full_name || "Applicant"}</td>
                        <td>
                          {p.applications?.membership_types?.title || "Membership"}
                        </td>
                        <td>{formatCurrency(Number(p.amount ?? 0))}</td>
                        <td>
                          {p.created_at
                            ? formatDate(p.created_at.slice(0, 10))
                            : "—"}
                        </td>
                        <td>
                          <select
                            className="finance-filter-input"
                            value={methodById[p.id] || "Bank Transfer"}
                            onChange={(e) =>
                              setMethodById((prev) => ({
                                ...prev,
                                [p.id]: e.target.value,
                              }))
                            }
                          >
                            <option value="Bank Transfer">Bank Transfer</option>
                            <option value="Cash">Cash</option>
                            <option value="Mobile Money">Mobile Money</option>
                          </select>
                        </td>
                        <td>
                          <input
                            type="text"
                            className="finance-filter-input"
                            placeholder="e.g. CBE-99812"
                            value={refById[p.id] ?? p.reference ?? ""}
                            onChange={(e) =>
                              setRefById((prev) => ({
                                ...prev,
                                [p.id]: e.target.value,
                              }))
                            }
                          />
                        </td>
                        <td>
                          <button
                            type="button"
                            className="finance-button"
                            disabled={busyId === p.id}
                            onClick={() => void handleConfirmPayment(p)}
                          >
                            <CheckCircle2 size={15} aria-hidden="true" />
                            <span>
                              {busyId === p.id ? "Confirming..." : "Confirm Paid"}
                            </span>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </FinanceCard>

          {appsNeedingFee.length > 0 && (
            <FinanceCard
              title={`Approved Applications Awaiting Custom Fee / Waiver (${appsNeedingFee.length})`}
            >
              <div className="finance-table-wrapper">
                <table className="finance-table">
                  <thead>
                    <tr>
                      <th>Applicant</th>
                      <th>Category</th>
                      <th>Fee (ETB)</th>
                      <th>Note / Reference</th>
                      <th>Waive?</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {appsNeedingFee.map((app) => {
                      const waive = Boolean(waiveByAppId[app.id]);
                      return (
                        <tr key={app.id}>
                          <td>
                            <div style={{ fontWeight: 600 }}>{app.full_name}</div>
                            <div style={{ fontSize: 12, color: "#64748b" }}>
                              {app.email}
                            </div>
                          </td>
                          <td>
                            {app.membership_types?.title || "Custom Tier"}
                          </td>
                          <td>
                            <input
                              type="number"
                              min={0}
                              className="finance-filter-input"
                              placeholder="Amount"
                              disabled={waive}
                              value={waive ? "0" : (feeByAppId[app.id] ?? "")}
                              onChange={(e) =>
                                setFeeByAppId((prev) => ({
                                  ...prev,
                                  [app.id]: e.target.value,
                                }))
                              }
                            />
                          </td>
                          <td>
                            <input
                              type="text"
                              className="finance-filter-input"
                              placeholder="BOARD-WAIVER or note"
                              value={noteByAppId[app.id] ?? ""}
                              onChange={(e) =>
                                setNoteByAppId((prev) => ({
                                  ...prev,
                                  [app.id]: e.target.value,
                                }))
                              }
                            />
                          </td>
                          <td>
                            <label
                              style={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: 6,
                                fontSize: 13,
                              }}
                            >
                              <input
                                type="checkbox"
                                checked={waive}
                                onChange={(e) =>
                                  setWaiveByAppId((prev) => ({
                                    ...prev,
                                    [app.id]: e.target.checked,
                                  }))
                                }
                              />
                              Waive
                            </label>
                          </td>
                          <td>
                            <button
                              type="button"
                              className="finance-button"
                              disabled={busyId === app.id}
                              onClick={() => void handleSetFee(app)}
                            >
                              {waive ? (
                                <ShieldCheck size={15} aria-hidden="true" />
                              ) : (
                                <Clock3 size={15} aria-hidden="true" />
                              )}
                              <span>
                                {busyId === app.id ? "Saving..." : "Apply Fee"}
                              </span>
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </FinanceCard>
          )}
        </>
      )}
    </div>
  );
}
