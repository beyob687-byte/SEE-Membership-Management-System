"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import FinanceCard from "../common/FinanceCard";
import FinanceEmptyState from "../common/FinanceEmptyState";
import TransactionDetails from "../transactions/TransactionDetails";
import { formatCurrency, formatDate } from "../../../lib/finance/formatters";
import type { FinanceTransaction } from "../../../types/finance/finance";

interface RecentTransactionsProps {
  transactions: FinanceTransaction[];
}

export default function RecentTransactions({
  transactions,
}: RecentTransactionsProps) {
  const [selectedTransaction, setSelectedTransaction] =
    useState<FinanceTransaction | null>(null);
  const latestTransactions = [...transactions]
    .sort((a, b) => b.paymentDate.localeCompare(a.paymentDate))
    .slice(0, 5);

  return (
    <FinanceCard title="Latest Transactions">
      {latestTransactions.length === 0 ? (
        <FinanceEmptyState
          title="No transactions yet"
          description="Received payments will appear here."
        />
      ) : (
        <div className="finance-table-scroll">
          <table className="finance-table finance-latest-table">
            <thead>
              <tr>
                <th>Member Name</th>
                <th>Membership Category</th>
                <th className="finance-table-number">Amount</th>
                <th>Payment Date</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {latestTransactions.map((transaction) => (
                <tr key={transaction.id}>
                  <td>{transaction.memberName}</td>
                  <td>{transaction.category}</td>
                  <td className="finance-table-number finance-table-amount">
                    {formatCurrency(transaction.amount)}
                  </td>
                  <td className="finance-table-muted">
                    {formatDate(transaction.paymentDate)}
                  </td>
                  <td>
                    <button
                      type="button"
                      className="finance-button finance-latest-view-button"
                      onClick={() => setSelectedTransaction(transaction)}
                      aria-label={`View transaction ${transaction.reference}`}
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="finance-latest-footer">
        <Link
          href="/finance/transactions"
          className="finance-text-link"
        >
          View All Transactions
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>

      <TransactionDetails
        transaction={selectedTransaction}
        onClose={() => setSelectedTransaction(null)}
      />
    </FinanceCard>
  );
}
