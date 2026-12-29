"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  AlertCircle,
  Loader2,
  ArrowRight,
  RefreshCw,
  Award,
  ShieldCheck,
} from "lucide-react";
import { useAuth } from "@/components/AuthProvider";
import { ApiError } from "@/lib/api";
import {
  formatEtb,
  formatProfileDate,
  getCertificateNumber,
  getPaymentCertificates,
  verifyChapaPayment,
} from "@/lib/profile";
import { ROUTES } from "@/lib/routes";
import type { BackendPayment } from "@/types/profile";

function PaymentCallbackContent() {
  const searchParams = useSearchParams();
  const { isAuthenticated, isLoading: authLoading } = useAuth();

  const txRef =
    searchParams.get("tx_ref") ||
    searchParams.get("trx_ref") ||
    searchParams.get("reference") ||
    "";

  const [status, setStatus] = useState<
    "verifying" | "success" | "error" | "missing" | "unauthenticated"
  >("verifying");
  const [payment, setPayment] = useState<BackendPayment | null>(null);
  const [errorMessage, setErrorMessage] = useState<string>("");

  const runVerification = useCallback(async () => {
    if (!txRef) {
      setStatus("missing");
      return;
    }

    setStatus("verifying");
    setErrorMessage("");

    try {
      const verified = await verifyChapaPayment(txRef);
      setPayment(verified);
      const paymentStatus = (verified?.status || "").toLowerCase();
      if (paymentStatus === "paid" || paymentStatus === "completed") {
        setStatus("success");
      } else {
        setErrorMessage(
          `Payment verification returned status "${verified?.status || "unknown"}". If you were debited, please click retry or contact SEE Finance.`
        );
        setStatus("error");
      }
    } catch (err) {
      setErrorMessage(
        err instanceof ApiError
          ? err.message
          : "We could not verify your Chapa transaction right now. Please try again."
      );
      setStatus("error");
    }
  }, [txRef]);

  useEffect(() => {
    if (authLoading) return;

    if (!txRef) {
      setStatus("missing");
      return;
    }

    if (!isAuthenticated) {
      setStatus("unauthenticated");
      return;
    }

    void runVerification();
  }, [authLoading, isAuthenticated, txRef, runVerification]);

  const certificates = getPaymentCertificates(payment);
  const issuedCert = certificates[0] ?? null;
  const certNumber = getCertificateNumber(issuedCert);

  return (
    <main className="min-h-[75vh] bg-[radial-gradient(ellipse_75%_55%_at_80%_0%,rgba(22, 49, 73,0.08),transparent_70%),#f8fafc] flex items-center justify-center px-4 py-14">
      <div className="w-full max-w-lg rounded-3xl border border-slate-200/80 bg-white p-8 sm:p-10 shadow-sm">
        {/* Verifying State */}
        {(authLoading || status === "verifying") && (
          <div className="text-center space-y-4" role="status">
            <div className="mx-auto w-14 h-14 rounded-2xl bg-[#edf1f2] text-[#163149] flex items-center justify-center">
              <Loader2 className="w-7 h-7 animate-spin" />
            </div>
            <h1 className="text-xl font-extrabold text-slate-900">
              Verifying Your Chapa Payment
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              Please wait while we confirm your transaction with Chapa and issue
              your official Social Enterprise Ethiopia membership certificate.
            </p>
            {txRef && (
              <p className="text-xs font-mono text-slate-400 pt-1">
                Reference: {txRef}
              </p>
            )}
          </div>
        )}

        {/* Success State */}
        {!authLoading && status === "success" && (
          <div className="text-center space-y-5">
            <div className="mx-auto w-16 h-16 rounded-2xl bg-[#edf1f2] border border-[#163149]/20 text-[#163149] flex items-center justify-center">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#edf1f2] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#163149]">
                <ShieldCheck className="w-3.5 h-3.5" />
                Payment Confirmed
              </span>
              <h1 className="mt-3 text-2xl font-extrabold text-slate-900">
                Membership Payment Successful
              </h1>
              <p className="mt-1.5 text-sm text-slate-600">
                Thank you! Your membership fee has been verified and recorded by
                Social Enterprise Ethiopia.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 text-left space-y-2.5 text-xs">
              {certNumber && (
                <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-slate-200/70">
                  <span className="text-slate-500 flex items-center gap-1.5">
                    <Award className="w-4 h-4 text-[#163149]" />
                    Certificate Number
                  </span>
                  <strong className="font-mono text-sm text-[#163149] tabular-nums">
                    {certNumber}
                  </strong>
                </div>
              )}

              <div className="flex items-center justify-between gap-2">
                <span className="text-slate-500">Transaction Reference</span>
                <span className="font-mono font-semibold text-slate-800 truncate max-w-[220px]">
                  {payment?.reference || payment?.tx_ref || txRef}
                </span>
              </div>

              {payment?.amount !== undefined && (
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-500">Amount Paid</span>
                  <strong className="text-slate-900 tabular-nums">
                    {formatEtb(payment.amount, payment.currency || "ETB")}
                  </strong>
                </div>
              )}

              {payment?.expires_at && (
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-500">Valid Until</span>
                  <strong className="text-slate-900">
                    {formatProfileDate(payment.expires_at)}
                  </strong>
                </div>
              )}
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              {issuedCert?.id && (
                <Link
                  href={`/profile/certificate/${encodeURIComponent(issuedCert.id)}`}
                  className="btn-outline w-full sm:w-auto px-5 py-2.5 text-sm rounded-xl gap-2"
                >
                  <Award className="w-4 h-4" />
                  View / Print Certificate
                </Link>
              )}
              <Link
                href={ROUTES.PROFILE}
                className="btn-primary w-full sm:w-auto px-6 py-2.5 text-sm rounded-xl gap-2"
              >
                <span>Go to My Profile</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        )}

        {/* Error State */}
        {!authLoading && status === "error" && (
          <div className="text-center space-y-5" role="alert">
            <div className="mx-auto w-14 h-14 rounded-2xl bg-rose-50 border border-rose-200 text-rose-600 flex items-center justify-center">
              <AlertCircle className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-xl font-extrabold text-slate-900">
                Payment Verification Failed
              </h1>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {errorMessage}
              </p>
              {txRef && (
                <p className="mt-2 text-xs font-mono text-slate-400">
                  Reference: {txRef}
                </p>
              )}
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => void runVerification()}
                className="btn-primary w-full sm:w-auto px-5 py-2.5 text-sm rounded-xl gap-2 cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Retry Verification</span>
              </button>
              <Link
                href={ROUTES.PROFILE}
                className="btn-outline w-full sm:w-auto px-5 py-2.5 text-sm rounded-xl"
              >
                Back to Profile
              </Link>
            </div>
          </div>
        )}

        {/* Missing Reference */}
        {!authLoading && status === "missing" && (
          <div className="text-center space-y-5">
            <div className="mx-auto w-14 h-14 rounded-2xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center">
              <AlertCircle className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-xl font-extrabold text-slate-900">
                Missing Payment Reference
              </h1>
              <p className="mt-2 text-sm text-slate-600">
                No Chapa transaction reference (<code>tx_ref</code>) was found
                in the callback URL. Please return to your profile to check your
                payment status.
              </p>
            </div>
            <Link
              href={ROUTES.PROFILE}
              className="btn-primary inline-flex px-6 py-2.5 text-sm rounded-xl gap-2"
            >
              <span>Return to Profile</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}

        {/* Unauthenticated State */}
        {!authLoading && status === "unauthenticated" && (
          <div className="text-center space-y-5">
            <div className="mx-auto w-14 h-14 rounded-2xl bg-sky-50 border border-sky-200 text-sky-600 flex items-center justify-center">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-xl font-extrabold text-slate-900">
                Sign In to Complete Verification
              </h1>
              <p className="mt-2 text-sm text-slate-600">
                Please sign in to your Social Enterprise Ethiopia account to
                verify transaction{" "}
                <span className="font-mono font-semibold text-slate-800">
                  {txRef}
                </span>
                .
              </p>
            </div>
            <Link
              href={ROUTES.LOGIN}
              className="btn-primary inline-flex px-6 py-2.5 text-sm rounded-xl gap-2"
            >
              <span>Sign In</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}

export default function PaymentCallbackPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-[75vh] bg-slate-50 flex items-center justify-center px-4 py-14">
          <div className="w-full max-w-lg rounded-3xl border border-slate-200/80 bg-white p-10 text-center space-y-3 shadow-sm">
            <Loader2 className="w-7 h-7 animate-spin text-[#163149] mx-auto" />
            <p className="text-sm font-semibold text-slate-700">
              Loading payment callback...
            </p>
          </div>
        </main>
      }
    >
      <PaymentCallbackContent />
    </Suspense>
  );
}
