import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import RegisterForm from "@/components/RegisterForm";
import { ROUTES } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Create Account | Social Enterprise Ethiopia",
  description:
    "Create your Social Enterprise Ethiopia portal account to apply for membership.",
};

export default function RegisterPage() {
  return (
    <main className="relative isolate flex min-h-[75vh] items-center overflow-hidden bg-[radial-gradient(ellipse_70%_60%_at_85%_10%,rgba(22, 49, 73,0.09),transparent_68%),#f8fafc] px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full border border-[#16324f]/[0.06] sm:h-96 sm:w-96"
      />
      <div className="relative mx-auto w-full max-w-5xl overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_24px_80px_-35px_rgba(22,50,79,0.25)]">
        <div className="grid lg:grid-cols-[0.88fr_1.12fr]">
          <aside className="relative hidden overflow-hidden bg-[#16324f] p-10 text-white lg:flex lg:flex-col lg:justify-between xl:p-12">
            <div
              aria-hidden="true"
              className="absolute -right-28 -top-20 h-80 w-80 rounded-full border border-white/10"
            />
            <div
              aria-hidden="true"
              className="absolute -right-8 top-10 h-56 w-56 rounded-full border border-[#72c8bd]/20"
            />
            <div className="relative">
              <Link
                href={ROUTES.HOME}
                className="inline-flex items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#16324f]"
                aria-label="Social Enterprise Ethiopia home"
              >
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-white p-1.5">
                  <Image
                    src="/images/logo.webp"
                    alt=""
                    width={44}
                    height={44}
                    className="h-full w-full object-contain"
                  />
                </span>
                <span className="flex flex-col leading-tight">
                  <span className="text-sm font-extrabold tracking-tight">
                    Social Enterprise
                  </span>
                  <span className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#72c8bd]">
                    Ethiopia
                  </span>
                </span>
              </Link>
            </div>

            <div className="relative py-12">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#72c8bd]">
                New member onboarding
              </span>
              <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight xl:text-4xl">
                Build Ethiopia&apos;s social enterprise ecosystem.
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/75">
                Register an account first, then submit your enterprise,
                individual, institutional, or recognition membership application
                online.
              </p>
              <div className="mt-8 flex items-center gap-3 text-xs font-semibold text-white/70">
                <span className="h-px w-8 bg-[#72c8bd]" />
                Social Enterprise Ethiopia
              </div>
            </div>

            <div className="relative flex items-center gap-2 text-xs text-white/55">
              <svg
                className="h-4 w-4 text-[#72c8bd]"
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

          <section className="p-6 sm:p-10 lg:p-12 xl:p-14">
            <div className="mb-7 lg:hidden">
              <Link
                href={ROUTES.HOME}
                className="inline-flex items-center gap-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#163149] focus-visible:ring-offset-2"
                aria-label="Social Enterprise Ethiopia home"
              >
                <Image
                  src="/images/logo.webp"
                  alt=""
                  width={40}
                  height={40}
                  className="h-9 w-9 object-contain"
                />
                <span className="flex flex-col leading-tight">
                  <span className="text-sm font-extrabold text-[#16324f]">
                    Social Enterprise
                  </span>
                  <span className="mt-0.5 text-[9px] font-bold uppercase tracking-[0.22em] text-[#163149]">
                    Ethiopia
                  </span>
                </span>
              </Link>
            </div>
            <RegisterForm />
          </section>
        </div>
      </div>
    </main>
  );
}
