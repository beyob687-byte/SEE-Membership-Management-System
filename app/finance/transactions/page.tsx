
import TransactionsPage from "../components/finance/transactions/TransactionsPage";

import {
  getTransactions,
  getMembershipCategoryGroups,
} from "../services/finance/financeService";

export default function FinanceTransactionsPage() {
  const transactions = getTransactions();
  const categoryGroups = getMembershipCategoryGroups();

  return (
    <TransactionsPage
      transactions={transactions}
      categoryGroups={categoryGroups}
    />
  );
}
