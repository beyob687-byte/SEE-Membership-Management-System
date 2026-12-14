"use client";

import type { MemberDashboardData } from "@/types/profile";
import { formatEtb, formatProfileDate } from "@/lib/profile";
import StatusBadge from "./StatusBadge";

interface ProfilePaymentsTabProps {
  data: MemberDashboardData;
}

export default function ProfilePaymentsTab({ data }: ProfilePaymentsTabProps) {
  const { payments, applications } = data;
  const latestTier = applications[0]?.membership_types ?? null;
  const pendingCount = payments.filter(
    (p) => (p.status || "").toLowerCase() === "pending"
  ).length;

  return (
    <div className="benefit-panel-enter space-y-6">
      {/* Membership Fee Overview */}
      <section className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Annual Membership Fee
          </span>
          <h2 className="text-xl font-extrabold text-slate-900 mt-1 tabular-nums">
            {latestTier ? (
              <>
                {formatEtb(latestTier.annual_fee, latestTier.currency || "ETB")}{" "}
                <span className="text-sm font-medium text-slate-500">
                  · {latestTier.title}
                </span>
              </>
            ) : (
              "No Active Membership Tier"
            )}
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            {latestTier?.fee_note ||
              "Online Chapa payment checkout will be enabled in the next release."}
          </p>
        </div>

        <button
          type="button"
          disabled
          title="Chapa online payment checkout is coming soon"
          className="btn-primary px-5 py-2.5 text-xs sm:text-sm rounded-[10px] opacity-60 cursor-not-allowed"
        >
          Pay with Chapa (Coming Soon)
        </button>
      </section>

      {pendingCount > 0 && (
        <div
          role="status"
          className="rounded-xl border border-amber-200 bg-amber-50/80 px-4 py-3 text-xs text-amber-950"
        >
          You have <strong>{pendingCount}</strong> pending payment
          {pendingCount > 1 ? "s" : ""}. Direct Chapa checkout is coming in the
          next phase — please check back soon or contact SEE Finance if you need
          assistance.
        </div>
      )}

      {/* Payment History */}
      <section className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-slate-900">Payment History</h3>
          <span className="text-xs text-slate-500 tabular-nums">
            {payments.length}{" "}
            {payments.length === 1 ? "record" : "records"}
          </span>
        </div>

        {payments.length === 0 ? (
          <div className="p-10 text-center text-xs sm:text-sm text-slate-500">
            No payment records found for your account yet. Payment records will
            appear here once an invoice is generated for your membership
            application.
          </div>
        ) : (
          <>
            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider text-[11px]">
                  <tr>
                    <th className="px-6 py-3 font-semibold">Reference</th>
                    <th className="px-6 py-3 font-semibold">Tier / Method</th>
                    <th className="px-6 py-3 font-semibold">Amount</th>
                    <th className="px-6 py-3 font-semibold">Status</th>
                    <th className="px-6 py-3 font-semibold">Paid At</th>
                    <th className="px-6 py-3 font-semibold">Expires At</th>
                    <th className="px-6 py-3 font-semibold text-right">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {payments.map((payment) => {
                    const status = (payment.status || "pending").toLowerCase();
                    const isPending = status === "pending";
                    const ref = payment.reference || payment.tx_ref || payment.id;
                    const method =
                      payment.method || payment.payment_method || "—";
                    const tierName =
                      payment.applications?.membership_types?.title ||
                      "Membership Fee";

                    return (
                      <tr
                        key={payment.id}
                        className="hover:bg-slate-50/70 transition-colors"
                      >
                        <td className="px-6 py-4 font-mono font-semibold text-slate-800 tabular-nums max-w-[160px] truncate">
                          {ref}
                        </td>
                        <td className="px-6 py-4 text-slate-700 font-medium">
                          {tierName}
                          <span className="block text-[11px] text-slate-400">
                            Method: {method}
                          </span>
                        </td>
                        <td className="px-6 py-4 font-bold text-slate-900 tabular-nums">
                          {formatEtb(payment.amount, payment.currency || "ETB")}
                        </td>
                        <td className="px-6 py-4">
                          <StatusBadge variant={status} />
                        </td>
                        <td className="px-6 py-4 text-slate-600">
                          {formatProfileDate(payment.paid_at)}
                        </td>
                        <td className="px-6 py-4 text-slate-600">
                          {formatProfileDate(payment.expires_at)}
                        </td>
                        <td className="px-6 py-4 text-right">
                          {isPending ? (
                            <button
                              type="button"
                              disabled
                              title="Chapa checkout coming soon"
                              className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-100 px-3 py-1.5 text-[11px] font-semibold text-slate-500 cursor-not-allowed"
                            >
                              Chapa (Coming soon)
                            </button>
                          ) : (
                            <span className="text-[11px] text-slate-400">
                              Recorded
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile Stacked Cards */}
            <div className="md:hidden divide-y divide-slate-100">
              {payments.map((payment) => {
                const status = (payment.status || "pending").toLowerCase();
                const isPending = status === "pending";
                const ref = payment.reference || payment.tx_ref || payment.id;
                const method = payment.method || payment.payment_method || "—";
                const tierName =
                  payment.applications?.membership_types?.title ||
                  "Membership Fee";

                return (
                  <div key={payment.id} className="p-4 space-y-2 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono font-bold text-slate-800 truncate">
                        {ref}
                      </span>
                      <StatusBadge variant={status} />
                    </div>
                    <div className="font-semibold text-slate-900">
                      {tierName} ·{" "}
                      <span className="tabular-nums text-[#007a6e]">
                        {formatEtb(payment.amount, payment.currency || "ETB")}
                      </span>
                    </div>
                    <div className="text-slate-500 space-y-0.5">
                      <p>Method: {method}</p>
                      <p>
                        Paid: {formatProfileDate(payment.paid_at)} · Expires:{" "}
                        {formatProfileDate(payment.expires_at)}
                      </p>
                    </div>
                    {isPending && (
                      <div className="pt-1">
                        <button
                          type="button"
                          disabled
                          className="w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-500 cursor-not-allowed"
                        >
                          Pay with Chapa (Coming soon)
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </>
        )}
      </section>
    </div>
  );
}
