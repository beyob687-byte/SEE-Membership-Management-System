"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { useAuth } from "@/components/AuthProvider";
import { ApiError } from "@/lib/api";
import { getDashboardRouteForRole } from "@/lib/auth";
import { registerSchema, type RegisterValues } from "@/lib/login-schema";
import { ROUTES } from "@/lib/routes";

type RegisterField = keyof RegisterValues;

function getSafeNextPath(): string | null {
  if (typeof window === "undefined") return null;
  const next = new URLSearchParams(window.location.search).get("next");
  if (!next || !next.startsWith("/") || next.startsWith("//")) return null;
  return next;
}

export default function RegisterForm() {
  const router = useRouter();
  const { register, isAuthenticated, user, isLoading } = useAuth();

  const [values, setValues] = useState<RegisterValues>({
    full_name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<Partial<Record<RegisterField, string>>>(
    {}
  );
  const [errorMessage, setErrorMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [nextPath, setNextPath] = useState<string | null>(null);

  useEffect(() => {
    setNextPath(getSafeNextPath());
  }, []);

  useEffect(() => {
    if (!isLoading && isAuthenticated && user) {
      router.replace(nextPath || getDashboardRouteForRole(user.role));
    }
  }, [isLoading, isAuthenticated, user, nextPath, router]);

  const updateField = (field: RegisterField, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setErrorMessage("");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage("");

    const result = registerSchema.safeParse(values);
    if (!result.success) {
      const nextErrors: Partial<Record<RegisterField, string>> = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0] as RegisterField;
        if (!nextErrors[field]) nextErrors[field] = issue.message;
      }
      setErrors(nextErrors);
      const firstInvalid = Object.keys(nextErrors)[0];
      requestAnimationFrame(() =>
        document.getElementById(`register-${firstInvalid}`)?.focus()
      );
      return;
    }

    setErrors({});
    setSubmitting(true);
    try {
      const auth = await register(
        result.data.full_name,
        result.data.email,
        result.data.password
      );
      const target = nextPath || getDashboardRouteForRole(auth.user.role);
      router.push(target);
    } catch (err) {
      if (err instanceof ApiError) {
        setErrorMessage(err.message);
        if (err.fieldErrors && Object.keys(err.fieldErrors).length > 0) {
          const mapped: Partial<Record<RegisterField, string>> = {};
          if (err.fieldErrors.full_name)
            mapped.full_name = err.fieldErrors.full_name;
          if (err.fieldErrors.email) mapped.email = err.fieldErrors.email;
          if (err.fieldErrors.password)
            mapped.password = err.fieldErrors.password;
          setErrors(mapped);
        }
      } else {
        setErrorMessage("Could not create your account. Please try again.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  const loginHref = nextPath
    ? `${ROUTES.LOGIN}?next=${encodeURIComponent(nextPath)}`
    : ROUTES.LOGIN;

  return (
    <div className="w-full">
      <div className="mb-7">
        <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#007a6e]">
          Create account
        </span>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#16324f] sm:text-4xl">
          Join SEE Portal
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
          Create your account to submit a membership application, track approval,
          and access your digital certificate.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <label
            htmlFor="register-full_name"
            className="mb-1.5 block text-sm font-semibold text-slate-700"
          >
            Full name
          </label>
          <input
            id="register-full_name"
            name="full_name"
            type="text"
            autoComplete="name"
            required
            value={values.full_name}
            onChange={(event) => updateField("full_name", event.target.value)}
            aria-invalid={Boolean(errors.full_name)}
            aria-describedby={
              errors.full_name ? "register-full_name-error" : undefined
            }
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#007a6e] focus:ring-2 focus:ring-[#007a6e]/15"
            placeholder="e.g. Abebe Kebede"
          />
          {errors.full_name && (
            <p
              id="register-full_name-error"
              className="mt-1.5 text-xs font-medium text-rose-700"
            >
              {errors.full_name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="register-email"
            className="mb-1.5 block text-sm font-semibold text-slate-700"
          >
            Email address
          </label>
          <input
            id="register-email"
            name="email"
            type="email"
            autoComplete="email"
            autoCapitalize="none"
            spellCheck={false}
            required
            value={values.email}
            onChange={(event) => updateField("email", event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "register-email-error" : undefined}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#007a6e] focus:ring-2 focus:ring-[#007a6e]/15"
            placeholder="you@example.com"
          />
          {errors.email && (
            <p
              id="register-email-error"
              className="mt-1.5 text-xs font-medium text-rose-700"
            >
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="register-password"
            className="mb-1.5 block text-sm font-semibold text-slate-700"
          >
            Password
          </label>
          <input
            id="register-password"
            name="password"
            type="password"
            autoComplete="new-password"
            required
            value={values.password}
            onChange={(event) => updateField("password", event.target.value)}
            aria-invalid={Boolean(errors.password)}
            aria-describedby={
              errors.password ? "register-password-error" : undefined
            }
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#007a6e] focus:ring-2 focus:ring-[#007a6e]/15"
            placeholder="At least 6 characters"
          />
          {errors.password && (
            <p
              id="register-password-error"
              className="mt-1.5 text-xs font-medium text-rose-700"
            >
              {errors.password}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="register-confirmPassword"
            className="mb-1.5 block text-sm font-semibold text-slate-700"
          >
            Confirm password
          </label>
          <input
            id="register-confirmPassword"
            name="confirmPassword"
            type="password"
            autoComplete="new-password"
            required
            value={values.confirmPassword}
            onChange={(event) =>
              updateField("confirmPassword", event.target.value)
            }
            aria-invalid={Boolean(errors.confirmPassword)}
            aria-describedby={
              errors.confirmPassword
                ? "register-confirmPassword-error"
                : undefined
            }
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#007a6e] focus:ring-2 focus:ring-[#007a6e]/15"
            placeholder="Re-enter your password"
          />
          {errors.confirmPassword && (
            <p
              id="register-confirmPassword-error"
              className="mt-1.5 text-xs font-medium text-rose-700"
            >
              {errors.confirmPassword}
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
          {submitting ? "Creating account..." : "Create account"}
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
          Already have an account?{" "}
          <Link
            href={loginHref}
            className="font-semibold text-[#007a6e] underline decoration-[#007a6e]/30 underline-offset-2 hover:decoration-[#007a6e]"
          >
            Sign in
          </Link>
        </p>
        <p className="text-xs text-slate-500">
          Want to explore tiers first?{" "}
          <Link
            href={ROUTES.MEMBERSHIP}
            className="font-semibold text-[#007a6e] underline decoration-[#007a6e]/30 underline-offset-2 hover:decoration-[#007a6e]"
          >
            View membership categories
          </Link>
        </p>
      </div>
    </div>
  );
}
