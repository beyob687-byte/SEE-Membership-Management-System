
import FinancialSummaryCards from "./FinancialSummaryCards";
import RevenueChart from "./RevenueChart";
import RecentTransactions from "./RecentTransactions";

import type {
  FinanceTransaction,
  MonthlyRevenue,
} from "../../../types/finance/finance";

interface FinanceOverviewProps {
  totalCollected: number;
  expectedRevenue: number;
  outstandingBalance: number;
  collectedThisMonth: number;
  revenueData: MonthlyRevenue[];
  transactions: FinanceTransaction[];
}

export default function FinanceOverview({
  totalCollected,
  expectedRevenue,
  outstandingBalance,
  collectedThisMonth,
  revenueData,
  transactions,
}: FinanceOverviewProps) {
  return (
    <div className="finance-overview-stack">
      <FinancialSummaryCards
        totalCollected={totalCollected}
        expectedRevenue={expectedRevenue}
        outstandingBalance={outstandingBalance}
        collectedThisMonth={collectedThisMonth}
      />

      <RevenueChart data={revenueData} />

      <RecentTransactions
        transactions={transactions}
      />
    </div>
  );
}
