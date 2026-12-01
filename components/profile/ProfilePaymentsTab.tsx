"use client";

import { useState } from "react";
import type { MemberProfileBundle } from "@/types/profile";
import { formatEtb } from "@/lib/profile";
import StatusBadge from "./StatusBadge";

interface ProfilePaymentsTabProps {
  profile: MemberProfileBundle;
  onOpenPayModal: () => void;
}

export default function ProfilePaymentsTab({
  profile,
  onOpenPayModal,
}: ProfilePaymentsTabProps) {
  const [receiptFeedback, setReceiptFeedback] = useState<string | null>(null);

  const handleReceiptDownload = (invoiceNumber: string) => {
    setReceiptFeedback(
      `Receipt ${invoiceNumber} download will connect to the billing archive.`
    );
    setTimeout(() => setReceiptFeedback(null), 3000);
  };

  return (
    <div className="benefit-panel-enter space-y-6">
      {/* Upcoming Renewal / Payment Summary */}
      <section className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Annual Membership Fee
          </span>
          <h2 className="text-xl font-extrabold text-slate-900 mt-1 tabular-nums">
            {formatEtb(profile.tier.annualFeeEtb)}{" "}
            <span className="text-sm font-medium text-slate-500">
              · {profile.tier.subcategoryTitle}
            </span>
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Upcoming payment deadline:{" "}
            <strong className="text-slate-800">
              {profile.tier.nextPaymentDeadline}
            </strong>
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenPayModal}
          className="btn-primary px-5 py-2.5 text-sm rounded-[10px] cursor-pointer"
        >
          Pay Annual Membership
        </button>
      </section>

      {/* Payment History */}
      <section className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-slate-900">Payment History</h3>
          <span className="text-xs text-slate-500 tabular-nums">
            {profile.payments.length} transactions
          </span>
        </div>

        {receiptFeedback && (
          <div
            role="status"
            className="mx-6 mt-4 rounded-xl border border-[#007a6e]/20 bg-[#f0f8f7] px-4 py-2.5 text-xs font-medium text-[#007a6e]"
          >
            {receiptFeedback}
          </div>
        )}

        {/* Desktop Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider text-[11px]">
              <tr>
                <th className="px-6 py-3 font-semibold">Invoice</th>
                <th className="px-6 py-3 font-semibold">Description</th>
                <th className="px-6 py-3 font-semibold">Date</th>
                <th className="px-6 py-3 font-semibold">Amount</th>
                <th className="px-6 py-3 font-semibold">Status</th>
                <th className="px-6 py-3 font-semibold text-right">Receipt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {profile.payments.map((payment) => (
                <tr key={payment.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="px-6 py-4 font-mono font-semibold text-slate-800 tabular-nums">
                    {payment.invoiceNumber}
                  </td>
                  <td className="px-6 py-4 text-slate-700 font-medium">
                    {payment.description}
                    <span className="block text-[11px] text-slate-400">
                      {payment.method}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-600">{payment.date}</td>
                  <td className="px-6 py-4 font-bold text-slate-900 tabular-nums">
                    {formatEtb(payment.amountEtb)}
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge variant={payment.status} />
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      type="button"
                      onClick={() => handleReceiptDownload(payment.invoiceNumber)}
                      className="text-[#007a6e] font-semibold hover:underline cursor-pointer"
                    >
                      PDF
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Stacked Cards */}
        <div className="md:hidden divide-y divide-slate-100">
          {profile.payments.map((payment) => (
            <div key={payment.id} className="p-4 space-y-2 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono font-bold text-slate-800">
                  {payment.invoiceNumber}
                </span>
                <StatusBadge variant={payment.status} />
              </div>
              <div className="font-semibold text-slate-900">
                {payment.description} ·{" "}
                <span className="tabular-nums">{formatEtb(payment.amountEtb)}</span>
              </div>
              <div className="flex items-center justify-between text-slate-500">
                <span>
                  {payment.date} · {payment.method}
                </span>
                <button
                  type="button"
                  onClick={() => handleReceiptDownload(payment.invoiceNumber)}
                  className="text-[#007a6e] font-semibold hover:underline cursor-pointer"
                >
                  Receipt PDF
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
