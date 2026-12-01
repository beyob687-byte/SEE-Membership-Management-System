import Link from "next/link";
import VerifyCard from "./VerifyCard";
import { ROUTES } from "../lib/routes";

export default function Hero() {
  return (
    <section className="relative hero-ambient py-14 sm:py-20 lg:py-24 border-b border-slate-200/70 overflow-hidden">
      {/* Subtle architectural grid overlay */}
      <div className="absolute inset-0 hero-grid-bg pointer-events-none" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Two-column layout on desktop, stacked on mobile */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: text side */}
          <div className="lg:col-span-7 flex flex-col items-start">
            {/* Eyebrow status pill */}
            <div className="hero-animate-1 inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold mb-5 bg-[#f0f8f7] text-[#007a6e] border border-[#007a6e]/20">
              <span className="w-2 h-2 rounded-full bg-[#007a6e] animate-pulse" aria-hidden="true" />
              Official SEE Digital Membership Platform
            </div>

            {/* H1 */}
            <h1 className="hero-animate-1 text-3xl sm:text-4xl md:text-5xl lg:text-[52px] font-extrabold text-slate-900 tracking-tight leading-[1.12]">
              Empowering Social Enterprises in Ethiopia
            </h1>

            {/* Subtext */}
            <p className="hero-animate-2 mt-5 sm:mt-6 text-base sm:text-lg lg:text-xl text-slate-600 leading-relaxed max-w-2xl">
              Register your social enterprise, manage your membership, renew
              annually, and access your membership certificate — all in one
              secure platform.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="hero-animate-3 mt-8 sm:mt-10 flex flex-wrap items-center gap-3.5">
              <Link
                href={ROUTES.MEMBERSHIP}
                className="btn-primary text-base sm:text-lg px-7 py-3.5 rounded-[10px] shadow-md"
              >
                <span>Register Your Enterprise</span>
                <svg
                  className="w-4 h-4 ml-2"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="2.5"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                  />
                </svg>
              </Link>

              <Link
                href="/events"
                className="btn-outline text-base sm:text-lg px-5 py-3.5 rounded-[10px]"
              >
                Explore Events
              </Link>
            </div>

            {/* Micro Trust Bar */}
            <div className="hero-animate-4 mt-8 pt-6 border-t border-slate-200/80 w-full max-w-lg grid grid-cols-3 gap-4">
              <div>
                <div className="text-sm font-bold text-slate-900">4 Categories</div>
                <div className="text-xs text-slate-500 mt-0.5">9 tailored tiers</div>
              </div>
              <div>
                <div className="text-sm font-bold text-[#007a6e]">QR Verified</div>
                <div className="text-xs text-slate-500 mt-0.5">Unique member ID</div>
              </div>
              <div>
                <div className="text-sm font-bold text-slate-900">Annual Renewal</div>
                <div className="text-xs text-slate-500 mt-0.5">End-to-end online</div>
              </div>
            </div>
          </div>

          {/* Right Column: Verify card side */}
          <div className="lg:col-span-5 w-full hero-animate-4">
            <VerifyCard />
          </div>
        </div>
      </div>
    </section>
  );
}
