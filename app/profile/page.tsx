import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { createAdminClient } from "@/lib/supabase/admin";
import { EMAIL_LOGIN_COOKIE } from "@/lib/email-login";
import { ROUTES } from "@/lib/routes";
import { signOut } from "./actions";

export const instant = false;

function displayValue(value: unknown): string {
  if (typeof value === "string") return value;
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  if (Array.isArray(value)) return value.map(displayValue).filter(Boolean).join(", ");
  if (value && typeof value === "object") return JSON.stringify(value);
  return "";
}

function humanize(value: string): string {
  return value
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replaceAll("_", " ")
    .replace(/\b\w/g, (character) => character.toUpperCase());
}

function formatDate(value: string | null | undefined): string {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
    timeZone: "UTC",
  }).format(date);
}

export default async function ProfilePage() {
  const cookieStore = await cookies();
  const userId = cookieStore.get(EMAIL_LOGIN_COOKIE)?.value;
  if (!userId) redirect(ROUTES.LOGIN);

  const supabase = createAdminClient();
  const { data: { user }, error: authError } = await supabase.auth.admin.getUserById(userId);
  if (authError || !user) redirect(ROUTES.LOGIN);

  const [{ data: accountProfile, error: profileError }, { data: applications, error: applicationsError }] = await Promise.all([
    supabase
      .from("profiles")
      .select("id, full_name")
      .eq("id", user.id)
      .maybeSingle(),
    supabase
      .from("applications")
      .select("id, status, full_name, email, phone, national_id, details, created_at, membership_types(category, subcategory, title, annual_fee, currency, fee_note)")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false }),
  ]);

  const application = applications?.find((item) => item.status === "approved") ?? applications?.[0] ?? null;
  const [{ data: payments, error: paymentsError }, { data: documents, error: documentsError }] = application
    ? await Promise.all([
        supabase
          .from("payments")
          .select("id, amount, currency, status, method, reference, paid_at, expires_at, created_at")
          .eq("application_id", application.id)
          .order("created_at", { ascending: false }),
        supabase
          .from("documents")
          .select("id, doc_type, file_name, mime_type, size_bytes, uploaded_at")
          .eq("application_id", application.id)
          .order("uploaded_at", { ascending: false }),
      ])
    : [{ data: [], error: null }, { data: [], error: null }];

  const paymentIds = (payments ?? []).map((payment) => payment.id);
  const { data: certificates, error: certificatesError } = paymentIds.length
    ? await supabase
        .from("certificates")
        .select("id, payment_id, certificate_number, status, issued_at, revoked_at, revoked_reason")
        .in("payment_id", paymentIds)
    : { data: [], error: null };

  const displayName = accountProfile?.full_name || application?.full_name || user.email || "SEE member";
  const details = application?.details && typeof application.details === "object"
    ? Object.entries(application.details as Record<string, unknown>)
        .map(([key, value]) => [key, displayValue(value)] as const)
        .filter(([, value]) => value.length > 0)
    : [];
  const membershipType = application?.membership_types;
  const membership = Array.isArray(membershipType) ? membershipType[0] : membershipType;
  const pageError = profileError || applicationsError || paymentsError || documentsError || certificatesError;

  return (
    <main className="min-h-[75vh] bg-slate-50/70 px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-5xl space-y-6">
        <header className="flex flex-wrap items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#007a6e]">SEE member account</p>
            <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-[#16324f] sm:text-3xl">{displayName}</h1>
            <p className="mt-1 text-sm text-slate-600">{user.email}</p>
          </div>
          <form action={signOut}>
            <button type="submit" className="btn-outline rounded-xl px-4 py-2.5 text-sm">Sign out</button>
          </form>
        </header>

        {pageError && (
          <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
            Some profile information could not be loaded. Please refresh or contact SEE for help.
          </p>
        )}

        <section className="grid gap-6 md:grid-cols-2">
          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-[#16324f]">Account</h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between gap-4"><dt className="text-slate-500">Name</dt><dd className="text-right font-medium text-slate-900">{displayName}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-slate-500">Email</dt><dd className="break-all text-right font-medium text-slate-900">{user.email}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-slate-500">Phone</dt><dd className="text-right font-medium text-slate-900">{application?.phone || "—"}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-slate-500">National ID</dt><dd className="text-right font-medium text-slate-900">{application?.national_id || "—"}</dd></div>
            </dl>
          </article>

          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-[#16324f]">Membership application</h2>
            {application ? (
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between gap-4"><dt className="text-slate-500">Status</dt><dd className="font-semibold capitalize text-slate-900">{application.status}</dd></div>
                <div className="flex justify-between gap-4"><dt className="text-slate-500">Membership type</dt><dd className="text-right font-medium text-slate-900">{membership?.title || membership?.subcategory || membership?.category || "—"}</dd></div>
                {membership?.annual_fee != null && <div className="flex justify-between gap-4"><dt className="text-slate-500">Annual fee</dt><dd className="font-medium text-slate-900">{membership.currency || "ETB"} {Number(membership.annual_fee).toLocaleString()}</dd></div>}
                <div className="flex justify-between gap-4"><dt className="text-slate-500">Submitted</dt><dd className="font-medium text-slate-900">{formatDate(application.created_at)}</dd></div>
              </dl>
            ) : (
              <p className="mt-4 text-sm leading-relaxed text-slate-600">This account does not have a linked membership application yet.</p>
            )}
          </article>
        </section>

        {details.length > 0 && (
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-[#16324f]">Application details</h2>
            <dl className="mt-4 grid gap-3 sm:grid-cols-2">
              {details.map(([key, value]) => (
                <div key={key} className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
                  <dt className="text-xs font-semibold text-slate-500">{humanize(key)}</dt>
                  <dd className="mt-1 break-words text-sm text-slate-900">{value}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-[#16324f]">Payments and certificates</h2>
          {(payments ?? []).length ? (
            <div className="mt-4 divide-y divide-slate-100">
              {(payments ?? []).map((payment) => {
                const certificate = (certificates ?? []).find((item) => item.payment_id === payment.id);
                return (
                  <div key={payment.id} className="grid gap-2 py-4 text-sm sm:grid-cols-2">
                    <div>
                      <p className="font-semibold text-slate-900">{payment.reference || `Payment ${payment.id.slice(0, 8)}`}</p>
                      <p className="mt-1 text-slate-600">{payment.currency} {Number(payment.amount).toLocaleString()} · {payment.method || "Payment method not recorded"}</p>
                      <p className="mt-1 text-xs text-slate-500">{payment.status} · {formatDate(payment.paid_at || payment.created_at)}{payment.expires_at ? ` · expires ${formatDate(payment.expires_at)}` : ""}</p>
                    </div>
                    <div className="sm:text-right">
                      {certificate ? (
                        <>
                          <p className="font-medium text-slate-900">Certificate {certificate.certificate_number}</p>
                          <p className="mt-1 text-xs capitalize text-slate-500">{certificate.status} · issued {formatDate(certificate.issued_at)}</p>
                          {certificate.revoked_reason && <p className="mt-1 text-xs text-slate-500">{certificate.revoked_reason}</p>}
                        </>
                      ) : <p className="text-slate-500">No certificate linked to this payment.</p>}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : <p className="mt-4 text-sm text-slate-600">No payments are linked to this application.</p>}
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-[#16324f]">Submitted documents</h2>
          {(documents ?? []).length ? (
            <ul className="mt-4 divide-y divide-slate-100">
              {(documents ?? []).map((document) => (
                <li key={document.id} className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm">
                  <span className="font-medium text-slate-900">{humanize(document.doc_type)} · {document.file_name}</span>
                  <span className="text-xs text-slate-500">{formatDate(document.uploaded_at)}</span>
                </li>
              ))}
            </ul>
          ) : <p className="mt-4 text-sm text-slate-600">No documents are linked to this application.</p>}
        </section>
      </div>
    </main>
  );
}
