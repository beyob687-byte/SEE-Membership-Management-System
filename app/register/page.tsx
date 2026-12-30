import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import RegisterForm from "@/components/RegisterForm";
import { ROUTES } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Create Account | SEE Membership Portal",
  description:
    "Create your Social Enterprise Ethiopia Membership Portal account to apply for membership.",
};

export default function RegisterPage() {
  return (
    <main className="flex min-h-[75vh] items-center bg-surface px-5 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto w-full max-w-5xl overflow-hidden rounded-2xl border border-line bg-white shadow-[0_3px_18px_-12px_rgba(22,49,73,0.16)]">
        <div className="grid lg:grid-cols-[0.88fr_1.12fr]">
          <aside className="hidden bg-primary p-10 text-white lg:flex lg:flex-col lg:justify-between xl:p-12">
            <div>
              <Link
                href={ROUTES.HOME}
                className="inline-flex items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                aria-label="Social Enterprise Ethiopia Membership Portal — home"
              >
                <Image
                  src="/images/logo.webp"
                  alt=""
                  width={44}
                  height={44}
                  className="h-11 w-11 shrink-0 object-contain"
                />
                <span className="flex flex-col">
                  <span className="text-base font-semibold leading-snug text-white">
                    Social Enterprise Ethiopia
                  </span>
                  <span className="text-xs font-medium text-accent-light/80">
                    Membership Portal
                  </span>
                </span>
              </Link>
            </div>

            <div className="py-12">
              <p className="text-xs font-semibold uppercase tracking-wider text-accent-light">
                New Member Onboarding
              </p>
              <h2 className="mt-3 text-3xl font-bold leading-tight text-white">
                Build Ethiopia&apos;s social enterprise ecosystem.
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/80">
                Register an account first, then submit your enterprise,
                individual, institutional, or recognition membership application
                online.
              </p>
            </div>

            <div className="flex items-center gap-2 border-t border-white/15 pt-5 text-xs text-white/70">
              <svg
                className="h-4 w-4 text-accent-light"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 3.75 5.25 6v5.25c0 4.18 2.87 7.96 6.75 9 3.88-1.04 6.75-4.82 6.75-9V6L12 3.75Z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m9 12 2 2 4-4"
                />
              </svg>
              Official QR-verified membership credentials
            </div>
          </aside>

          <section className="p-6 sm:p-10 lg:p-12">
            <RegisterForm />
          </section>
        </div>
      </div>
    </main>
  );
}
