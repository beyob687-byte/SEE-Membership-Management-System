import { Suspense } from "react";
import { connection } from "next/server";

import FinanceLoading from "../components/finance/common/FinanceLoading";
import FinancialReports from "../components/finance/reports/FinancialReports";

import {
  getMembershipCategoryGroups,
  getTransactions,
} from "../services/finance/financeService";

export default function FinanceReportsPage() {
  return (
    <Suspense fallback={<FinanceLoading />}>
      <FinanceReportsContent />
    </Suspense>
  );
}

async function FinanceReportsContent() {
  await connection();


  const transactions = getTransactions();
  const categoryGroups = getMembershipCategoryGroups();
  const now = new Date();
  const currentDate = [
    String(now.getFullYear()).padStart(4, "0"),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
  ].join("-");

  return (
    <FinancialReports
      transactions={transactions}
      categoryGroups={categoryGroups}
      currentDate={currentDate}
    />
  );
}
