"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { RefreshCw } from "lucide-react";

import { useAuth } from "@/components/AuthProvider";
import { ApiError } from "@/lib/api";
import {
  fetchAllPayments,
  fetchFinanceSummary,
  type FinanceSummaryResponse,
} from "@/lib/admin-api";
import { ROUTES } from "@/lib/routes";
import type { BackendPayment } from "@/types/profile";

import FinanceOverview from "./components/finance/overview/FinanceOverview";
import FinanceLoading from "./components/finance/common/FinanceLoading";
import {
  mapPaymentsToTransactions,
  mapSummaryToMonthlyRevenue,
  mapSummaryToOverview,
} from "./lib/finance/liveFinanceMapper";

export default function FinancePage() {
  const router = useRouter();
  const { logout } = useAuth();

  const [summaryRes, setSummaryRes] = useState<FinanceSummaryResponse | null>(
    null
  );
  const [payments, setPayments] = useState<BackendPayment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadOverview = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [sum, pay] = await Promise.all([
        fetchFinanceSummary(),
        fetchAllPayments(),
      ]);
      setSummaryRes(sum);
      setPayments(pay);
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        logout();
        router.replace(ROUTES.LOGIN);
        return;
      }
      setError(
        err instanceof ApiError
          ? err.message
          : "Could not load finance overview from the backend."
      );
    } finally {
      setLoading(false);
    }
  }, [logout, router]);

  useEffect(() => {
    let active = true;
    Promise.all([fetchFinanceSummary(), fetchAllPayments()])
      .then(([sum, pay]) => {
        if (!active) return;
        setSummaryRes(sum);
        setPayments(pay);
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
            : "Could not load finance overview from the backend."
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

  const overview = useMemo(
    () => mapSummaryToOverview(summaryRes, transactions),
    [summaryRes, transactions]
  );

  const monthlyRevenue = useMemo(
    () => mapSummaryToMonthlyRevenue(summaryRes, transactions),
    [summaryRes, transactions]
  );

  return (
    <div className="finance-page-stack">
      <div
        className="finance-page-heading"
        style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          gap: 12,
          flexWrap: "wrap",
        }}
      >
        <div>
          <h1 className="finance-page-title">Finance Overview</h1>
          <p className="finance-page-description">
            Live overview of collected payments, pending balances, and monthly
            revenue.
          </p>
        </div>

        <button
          type="button"
          className="finance-button"
          onClick={() => void loadOverview()}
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
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "14px 18px",
          }}
        >
          <span>{error}</span>
          <button
            type="button"
            className="finance-button"
            onClick={() => void loadOverview()}
          >
            Retry
          </button>
        </div>
      )}

      {loading ? (
        <FinanceLoading />
      ) : (
        <FinanceOverview
          totalCollected={overview.totalCollected}
          expectedRevenue={overview.expectedRevenue}
          outstandingBalance={overview.outstandingBalance}
          collectedThisMonth={overview.collectedThisMonth}
          revenueData={monthlyRevenue}
          transactions={transactions}
        />
      )}
    </div>
  );
}
