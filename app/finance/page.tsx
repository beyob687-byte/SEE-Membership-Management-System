
import { Suspense } from "react";
import { connection } from "next/server";

import FinanceOverview from "./components/finance/overview/FinanceOverview";
import FinanceLoading from "./components/finance/common/FinanceLoading";

import {
  getFinanceOverviewSummary,
  getTransactions,
  getMonthlyRevenue,
} from "./services/finance/financeService";

export default function FinancePage() {
  return (
    <Suspense fallback={<FinanceLoading />}>
      <FinanceOverviewPage />
    </Suspense>
  );
}

async function FinanceOverviewPage() {
  await connection();

  const summary = getFinanceOverviewSummary();
  const transactions = getTransactions();
  const monthlyRevenue = getMonthlyRevenue();

  return (
    <div className="finance-page-stack">
      <div className="finance-page-heading">
        <h1 className="finance-page-title">
          Finance Overview
        </h1>

        <p className="finance-page-description">
          Overview of received payments and financial activity.
        </p>
      </div>

      <FinanceOverview
        totalCollected={summary.totalCollected}
        expectedRevenue={summary.expectedRevenue}
        outstandingBalance={summary.outstandingBalance}
        collectedThisMonth={summary.collectedThisMonth}
        revenueData={monthlyRevenue}
        transactions={transactions}
      />
    </div>
  );
}
