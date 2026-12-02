"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { loginSchema, type LoginValues } from "@/lib/login-schema";
import { ROUTES } from "@/lib/routes";
import { loginWithMockCredentials } from "@/app/login/actions";
import {
  MOCK_ROLE_DASHBOARD_ROUTES,
  type MockUserRole,
} from "@/lib/mock-user-session";

type LoginField = keyof LoginValues;

type DemoAccount = {
  displayName: string;
  email: string;
  loginId: string;
  password: string;
  role: MockUserRole;
};

export default function LoginForm({
  demoAccounts = [],
}: {
  demoAccounts: DemoAccount[];
}) {
  const [values, setValues] = useState<LoginValues>({
    identifier: "",
    password: "",
  });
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
      const loginResult = await loginWithMockCredentials(
        result.data.identifier,
        result.data.password
      );
      if (loginResult.success) {
        window.location.assign(MOCK_ROLE_DASHBOARD_ROUTES[loginResult.role]);
      } else {
        setNotice(loginResult.message);
      }
    } catch {
      setNotice("Could not sign in. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full">
      <div className="mb-8">
        <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#007a6e]">SEE portal access</span>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#16324f] sm:text-4xl">Welcome back</h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
          Sign in with a demo email or account ID and password.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div>
          <label htmlFor="login-identifier" className="mb-1.5 block text-sm font-semibold text-slate-700">Email or account ID</label>
          <input
            id="login-identifier"
            name="identifier"
            type="text"
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
            required
            value={values.identifier}
            onChange={(event) => updateField("identifier", event.target.value)}
            aria-invalid={Boolean(errors.identifier)}
            aria-describedby={errors.identifier ? "login-identifier-error" : undefined}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#007a6e] focus:ring-2 focus:ring-[#007a6e]/15"
            placeholder="you@example.com or SEE-2026-0418 / ADM-001 / FIN-001"
          />
          {errors.identifier && <p id="login-identifier-error" className="mt-1.5 text-xs font-medium text-rose-700">{errors.identifier}</p>}
        </div>

        <div>
          <label htmlFor="login-password" className="mb-1.5 block text-sm font-semibold text-slate-700">Password</label>
          <input
            id="login-password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            value={values.password}
            onChange={(event) => updateField("password", event.target.value)}
            aria-invalid={Boolean(errors.password)}
            aria-describedby={errors.password ? "login-password-error" : undefined}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#007a6e] focus:ring-2 focus:ring-[#007a6e]/15"
            placeholder="Enter your demo password"
          />
          {errors.password && <p id="login-password-error" className="mt-1.5 text-xs font-medium text-rose-700">{errors.password}</p>}
        </div>

        {notice && (
          <div role="status" aria-live="polite" className="rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm leading-relaxed text-sky-950">
            {notice}
          </div>
        )}

        <button type="submit" disabled={submitting} className="btn-primary min-h-12 w-full rounded-xl px-5 py-3 text-sm shadow-sm focus-visible:ring-offset-2 disabled:cursor-wait disabled:opacity-70">
          {submitting ? "Signing in..." : "Sign in"}
          <svg className="ml-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12h15m-6-6 6 6-6 6" />
          </svg>
        </button>
      </form>

      <div className="mt-7 border-t border-slate-100 pt-5 text-center">
        <p className="text-sm text-slate-600">Need help accessing your account? <Link href={ROUTES.CONTACT} className="font-semibold text-[#007a6e] underline decoration-[#007a6e]/30 underline-offset-2 hover:decoration-[#007a6e]">Contact SEE</Link>.</p>
        <p className="mt-3 text-xs text-slate-500">Use one of the sample accounts supplied for this prototype.</p>
        <details className="mt-4 rounded-xl border border-slate-200 bg-slate-50 text-left">
          <summary className="cursor-pointer px-4 py-3 text-sm font-semibold text-[#007a6e]">
            Show demo accounts
          </summary>
          <ul className="space-y-3 border-t border-slate-200 p-4">
            {demoAccounts.map((account) => (
              <li key={account.email} className="text-xs text-slate-700">
                <p className="font-semibold text-slate-900">{account.displayName}</p>
                <p className="mt-1">Email: {account.email}</p>
                <p>Account ID: {account.loginId}</p>
                <p>Role: {account.role}</p>
                <p>
                  Password: <code className="font-semibold">{account.password}</code>
                </p>
              </li>
            ))}
          </ul>
        </details>
      </div>
    </div>
  );
}
