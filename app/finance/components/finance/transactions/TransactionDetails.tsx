
"use client";

import type { ReactNode } from "react";
import { X, Receipt, CalendarDays, UserRound, CreditCard } from "lucide-react";

import type { FinanceTransaction } from "../../../types/finance/finance";
import { formatCurrency, formatDate } from "../../../lib/finance/formatters";

interface TransactionDetailsProps {
  transaction: FinanceTransaction | null;
  onClose: () => void;
}

export default function TransactionDetails({
  transaction,
  onClose,
}: TransactionDetailsProps) {
  if (!transaction) return null;

  return (
    <div
      className="finance-detail-backdrop"
      onClick={onClose}
    >
      <div
        className="finance-detail-dialog"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="finance-transaction-details-title"
      >
        <div className="finance-detail-header">
          <div>
            <h2 id="finance-transaction-details-title">
              Transaction Details
            </h2>

            <p>
              Financial transaction information
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close transaction details"
            className="finance-detail-close"
          >
            <X size={20} />
          </button>
        </div>

        <div className="finance-detail-amount">
          <p>Amount Received</p>

          <h3>
            {formatCurrency(transaction.amount)}
          </h3>
        </div>

        <div className="finance-detail-list">
          <DetailRow
            icon={<Receipt size={18} />}
            label="Reference"
            value={transaction.reference}
          />

          <DetailRow
            icon={<UserRound size={18} />}
            label="Member"
            value={transaction.memberName}
          />

          <DetailRow
            icon={<UserRound size={18} />}
            label="Member ID"
            value={transaction.memberId}
          />

          <DetailRow
            icon={<UserRound size={18} />}
            label="Organization"
            value={transaction.organizationName || "Not applicable"}
          />

          <DetailRow
            icon={<Receipt size={18} />}
            label="Main Membership Category"
            value={transaction.mainCategory}
          />

          <DetailRow
            icon={<Receipt size={18} />}
            label="Membership Subcategory"
            value={transaction.category}
          />

          <DetailRow
            icon={<CreditCard size={18} />}
            label="Payment Method"
            value={transaction.paymentMethod}
          />

          <DetailRow
            icon={<CalendarDays size={18} />}
            label="Payment Date"
            value={formatDate(transaction.paymentDate)}
          />

          <DetailRow
            icon={<CalendarDays size={18} />}
            label="Membership Start Date"
            value={formatDate(transaction.membershipStartDate)}
          />

          <DetailRow
            icon={<CalendarDays size={18} />}
            label="Membership Expiry Date"
            value={formatDate(transaction.membershipExpiryDate)}
          />
        </div>

        <button
          type="button"
          onClick={onClose}
          className="finance-detail-dismiss"
        >
          Close
        </button>
      </div>
    </div>
  );
}

interface DetailRowProps {
  icon: ReactNode;
  label: string;
  value: string;
}

function DetailRow({ icon, label, value }: DetailRowProps) {
  return (
    <div className="finance-detail-row">
      <div className="finance-detail-row-icon">{icon}</div>

      <div>
        <p className="finance-detail-row-label">{label}</p>
        <p className="finance-detail-row-value">{value}</p>
      </div>
    </div>
  );
}
