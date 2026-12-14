"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { useAuth } from "@/components/AuthProvider";
import { ApiError } from "@/lib/api";
import { getDashboardRouteForRole } from "@/lib/auth";
import { loginSchema, type LoginValues } from "@/lib/login-schema";
import { ROUTES } from "@/lib/routes";

type LoginField = keyof LoginValues;

function getSafeNextPath(): string | null {
  if (typeof window === "undefined") return null;
  const next = new URLSearchParams(window.location.search).get("next");
  if (!next || !next.startsWith("/") || next.startsWith("//")) return null;
  return next;
}

export default function LoginForm() {
  const router = useRouter();
  const { login, isAuthenticated, user, isLoading } = useAuth();

  const [values, setValues] = useState<LoginValues>({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState<Partial<Record<LoginField, string>>>({});
  const [errorMessage, setErrorMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [nextPath, setNextPath] = useState<string | null>(null);

  useEffect(() => {
    setNextPath(getSafeNextPath());
  }, []);

  // Redirect already-authenticated users to their dashboard (or ?next=)
  useEffect(() => {
    if (!isLoading && isAuthenticated && user) {
      router.replace(nextPath || getDashboardRouteForRole(user.role));
    }
  }, [isLoading, isAuthenticated, user, nextPath, router]);

  const updateField = (field: LoginField, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setErrorMessage("");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage("");

    const result = loginSchema.safeParse(values);
    if (!result.success) {
      const nextErrors: Partial<Record<LoginField, string>> = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0] as LoginField;
        if (!nextErrors[field]) nextErrors[field] = issue.message;
      }
      setErrors(nextErrors);
      const firstInvalid = Object.keys(nextErrors)[0];
      requestAnimationFrame(() =>
        document.getElementById(`login-${firstInvalid}`)?.focus()
      );
      return;
    }

    setErrors({});
    setSubmitting(true);
    try {
      const auth = await login(result.data.email, result.data.password);
      const target = nextPath || getDashboardRouteForRole(auth.user.role);
      router.push(target);
    } catch (err) {
      if (err instanceof ApiError) {
        setErrorMessage(err.message);
        if (err.fieldErrors && Object.keys(err.fieldErrors).length > 0) {
          const mapped: Partial<Record<LoginField, string>> = {};
          if (err.fieldErrors.email) mapped.email = err.fieldErrors.email;
          if (err.fieldErrors.password)
            mapped.password = err.fieldErrors.password;
          setErrors(mapped);
        }
      } else {
        setErrorMessage("Could not sign in. Please try again.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  const registerHref = nextPath
    ? `${ROUTES.REGISTER}?next=${encodeURIComponent(nextPath)}`
    : ROUTES.REGISTER;

  return (
    <div className="w-full">
      <div className="mb-8">
        <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#007a6e]">
          SEE portal access
        </span>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#16324f] sm:text-4xl">
          Welcome back
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
          Sign in with your email and password to manage your SEE membership.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div>
          <label
            htmlFor="login-email"
            className="mb-1.5 block text-sm font-semibold text-slate-700"
          >
            Email address
          </label>
          <input
            id="login-email"
            name="email"
            type="email"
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
          {errors.email && (
            <p
              id="login-email-error"
              className="mt-1.5 text-xs font-medium text-rose-700"
            >
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="login-password"
            className="mb-1.5 block text-sm font-semibold text-slate-700"
          >
            Password
          </label>
          <input
            id="login-password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            value={values.password}
            onChange={(event) => updateField("password", event.target.value)}
            aria-invalid={Boolean(errors.password)}
            aria-describedby={
              errors.password ? "login-password-error" : undefined
            }
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#007a6e] focus:ring-2 focus:ring-[#007a6e]/15"
            placeholder="Enter your password"
          />
          {errors.password && (
            <p
              id="login-password-error"
              className="mt-1.5 text-xs font-medium text-rose-700"
            >
              {errors.password}
            </p>
          )}
        </div>

        {errorMessage && (
          <div
            role="alert"
            aria-live="polite"
            className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm leading-relaxed text-rose-800"
          >
            {errorMessage}
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="btn-primary min-h-12 w-full rounded-xl px-5 py-3 text-sm shadow-sm focus-visible:ring-offset-2 disabled:cursor-wait disabled:opacity-70 cursor-pointer"
        >
          {submitting ? "Signing in..." : "Sign in"}
          <svg
            className="ml-2 h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2.2"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4.5 12h15m-6-6 6 6-6 6"
            />
          </svg>
        </button>
      </form>

      <div className="mt-7 border-t border-slate-100 pt-5 text-center space-y-2.5">
        <p className="text-sm text-slate-600">
          Don&apos;t have an account yet?{" "}
          <Link
            href={registerHref}
            className="font-semibold text-[#007a6e] underline decoration-[#007a6e]/30 underline-offset-2 hover:decoration-[#007a6e]"
          >
            Create an account
          </Link>
        </p>
        <p className="text-xs text-slate-500">
          Need help accessing your account?{" "}
          <Link
            href={ROUTES.CONTACT}
            className="font-semibold text-[#007a6e] underline decoration-[#007a6e]/30 underline-offset-2 hover:decoration-[#007a6e]"
          >
            Contact SEE
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
