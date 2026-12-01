"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { loginSchema, type LoginValues } from "@/lib/login-schema";
import { ROUTES } from "@/lib/routes";
import { createClient } from "@/app/utils/supabase/client";

type LoginField = keyof LoginValues;

export default function LoginForm() {
  const [values, setValues] = useState<LoginValues>({ email: "" });
  const [errors, setErrors] = useState<Partial<Record<LoginField, string>>>({});
  const [notice, setNotice] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const updateField = (field: LoginField, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setNotice("");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setNotice("");

    const result = loginSchema.safeParse(values);
    if (!result.success) {
      const nextErrors: Partial<Record<LoginField, string>> = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0] as LoginField;
        if (!nextErrors[field]) nextErrors[field] = issue.message;
      }
      setErrors(nextErrors);
      const firstInvalid = Object.keys(nextErrors)[0];
      requestAnimationFrame(() => document.getElementById(`login-${firstInvalid}`)?.focus());
      return;
    }

    setErrors({});
    setSubmitting(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithOtp({
        email: result.data.email,
        options: {
          shouldCreateUser: false,
          emailRedirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(ROUTES.PROFILE)}`,
        },
      });

      setNotice(
        error
          ? "We could not start sign-in. Check the email address and try again, or contact SEE for help."
          : "If this email belongs to an existing account, a sign-in link has been sent. Open it to continue."
      );
    } catch {
      setNotice("We could not start sign-in. Try again, or contact SEE for help.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full">
      <div className="mb-8">
        <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#007a6e]">Member access</span>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#16324f] sm:text-4xl">Welcome back</h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
          Enter the email address on your existing SEE account. We’ll send a secure sign-in link.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div>
          <label htmlFor="login-email" className="mb-1.5 block text-sm font-semibold text-slate-700">Email address</label>
          <input
            id="login-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            autoCapitalize="none"
            spellCheck={false}
            required
            value={values.email}
            onChange={(event) => updateField("email", event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "login-email-error" : undefined}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#007a6e] focus:ring-2 focus:ring-[#007a6e]/15"
            placeholder="you@example.com"
          />
          {errors.email && <p id="login-email-error" className="mt-1.5 text-xs font-medium text-rose-700">{errors.email}</p>}
        </div>

        {notice && (
          <div role="status" aria-live="polite" className="rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm leading-relaxed text-sky-950">
            {notice}
          </div>
        )}

        <button type="submit" disabled={submitting} className="btn-primary min-h-12 w-full rounded-xl px-5 py-3 text-sm shadow-sm focus-visible:ring-offset-2 disabled:cursor-wait disabled:opacity-70">
          {submitting ? "Sending link..." : "Email me a sign-in link"}
          <svg className="ml-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12h15m-6-6 6 6-6 6" />
          </svg>
        </button>
      </form>

      <div className="mt-7 border-t border-slate-100 pt-5 text-center">
        <p className="text-sm text-slate-600">Need help accessing your account? <Link href={ROUTES.CONTACT} className="font-semibold text-[#007a6e] underline decoration-[#007a6e]/30 underline-offset-2 hover:decoration-[#007a6e]">Contact SEE</Link>.</p>
        <p className="mt-3 text-xs text-slate-500">Only existing SEE accounts can sign in here.</p>
      </div>
    </div>
  );
}
