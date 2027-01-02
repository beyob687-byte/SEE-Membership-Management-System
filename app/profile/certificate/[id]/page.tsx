"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Printer, Loader2, AlertCircle } from "lucide-react";
import { useAuth } from "@/components/AuthProvider";
import { ApiError } from "@/lib/api";
import { fetchMemberDashboardData } from "@/lib/profile";
import { ROUTES } from "@/lib/routes";
import type { BackendCertificate, MemberDashboardData } from "@/types/profile";
import { OfficialSeeCertificate } from "@/components/profile/CertificateModal";

function CertificatePrintContent() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { isAuthenticated, isLoading: authLoading } = useAuth();

  const [dashboard, setDashboard] = useState<MemberDashboardData | null>(null);
  const [certificate, setCertificate] = useState<BackendCertificate | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (authLoading) return;
    if (!isAuthenticated) {
      router.replace(ROUTES.LOGIN);
      return;
    }

    let active = true;
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchMemberDashboardData();
        if (!active) return;
        setDashboard(data);
        const certId = params?.id ? decodeURIComponent(String(params.id)) : "";
        const found =
          data.certificates.find(
            (c) =>
              c.id === certId ||
              c.certificate_number === certId ||
              c.verification_code === certId
          ) ?? data.certificates[0] ?? null;

        if (!found) {
          setError("No issued membership certificate was found for your account.");
        } else {
          setCertificate(found);
        }
      } catch (err) {
        if (!active) return;
        setError(
          err instanceof ApiError
            ? err.message
            : "Could not load your membership certificate."
        );
      } finally {
        if (active) setLoading(false);
      }
    };

    void load();
    return () => {
      active = false;
    };
  }, [authLoading, isAuthenticated, params?.id, router]);

  const handlePrint = () => {
    document.body.classList.add("printing-see-certificate");
    const cleanup = () => {
      document.body.classList.remove("printing-see-certificate");
      window.removeEventListener("afterprint", cleanup);
    };
    window.addEventListener("afterprint", cleanup, { once: true });
    window.print();
  };

  if (authLoading || loading) {
    return (
      <main className="min-h-[70vh] flex items-center justify-center px-4 py-12">
        <div className="text-center space-y-3">
          <Loader2 className="w-7 h-7 animate-spin text-[#163149] mx-auto" />
          <p className="text-sm font-medium text-slate-600">
            Loading official certificate...
          </p>
        </div>
      </main>
    );
  }

  if (error || !certificate) {
    return (
      <main className="min-h-[70vh] flex items-center justify-center px-4 py-12">
        <div className="max-w-md w-full rounded-2xl border border-rose-200 bg-white p-8 text-center space-y-4 shadow-xs">
          <AlertCircle className="w-10 h-10 text-rose-500 mx-auto" />
          <h1 className="text-lg font-bold text-slate-900">
            Certificate Unavailable
          </h1>
          <p className="text-sm text-slate-600">{error}</p>
          <Link
            href={ROUTES.PROFILE}
            className="btn-primary inline-flex px-5 py-2.5 text-sm rounded-xl gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Profile</span>
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="see-certificate-page-root min-h-screen bg-slate-100/80 py-8 px-4 sm:px-6">
      <div className="max-w-[980px] mx-auto space-y-5">
        <div className="no-print flex flex-wrap items-center justify-between gap-3 bg-white rounded-2xl border border-slate-200 px-5 py-3.5 shadow-xs">
          <Link
            href={ROUTES.PROFILE}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-700 hover:text-[#163149]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Member Profile</span>
          </Link>

          <button
            type="button"
            onClick={handlePrint}
            className="btn-primary text-xs sm:text-sm px-5 py-2.5 rounded-xl gap-2 cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Print / Save Certificate PDF</span>
          </button>
        </div>

        <div className="see-certificate-print-root">
          <OfficialSeeCertificate
            certificate={certificate}
            fallbackApp={dashboard?.applications[0] ?? null}
            fallbackUser={dashboard?.user ?? null}
          />
        </div>
      </div>
    </main>
  );
}

export default function CertificatePrintPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-[70vh] flex items-center justify-center px-4 py-12">
          <div className="text-center space-y-3">
            <Loader2 className="w-7 h-7 animate-spin text-[#163149] mx-auto" />
            <p className="text-sm font-medium text-slate-600">
              Loading official certificate...
            </p>
          </div>
        </main>
      }
    >
      <CertificatePrintContent />
    </Suspense>
  );
}
