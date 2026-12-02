"use client";

import type { FinanceTransaction } from "../../../types/finance/finance";
import { formatCurrency, formatDate } from "../../../lib/finance/formatters";

interface TransactionTableProps {
  transactions: FinanceTransaction[];
  onSelectTransaction: (transaction: FinanceTransaction) => void;
}

export default function TransactionTable({
  transactions,
  onSelectTransaction,
}: TransactionTableProps) {
  return (
    <div className="finance-table-scroll finance-table-frame">
      <table className="finance-table finance-transactions-table">
        <thead>
          <tr>
            <th>Transaction Reference</th>
            <th>Member Name</th>
            <th>Member ID</th>
            <th>Organization</th>
            <th>Main Membership Category</th>
            <th>Membership Subcategory</th>
            <th className="finance-table-number">Amount</th>
            <th>Payment Method</th>
            <th>Payment Date</th>
            <th>Membership Start Date</th>
            <th>Membership Expiry Date</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {transactions.length > 0 ? (
            transactions.map((transaction) => (
              <tr key={transaction.id}>
                <td className="finance-table-reference">
                  {transaction.reference}
                </td>
                <td>{transaction.memberName}</td>
                <td>{transaction.memberId || "—"}</td>
                <td>{transaction.organizationName || "—"}</td>
                <td>{transaction.mainCategory}</td>
                <td>{transaction.category}</td>
                <td className="finance-table-number finance-table-amount">
                  {formatCurrency(transaction.amount)}
                </td>
                <td>{transaction.paymentMethod}</td>
                <td className="finance-table-muted">
                  {formatDate(transaction.paymentDate)}
                </td>
                <td className="finance-table-muted">
                  {formatDate(transaction.membershipStartDate)}
                </td>
                <td className="finance-table-muted">
                  {formatDate(transaction.membershipExpiryDate)}
                </td>
                <td>
                  <button
                    type="button"
                    className="finance-button finance-table-action"
                    onClick={() => onSelectTransaction(transaction)}
                    aria-label={`View details for ${transaction.reference}`}
                  >
                    View Details
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={12} className="finance-table-empty">
                No transaction records found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
