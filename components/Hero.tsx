import Link from "next/link";
import VerifyCard from "./VerifyCard";
import { ROUTES } from "@/lib/routes";

export default function Hero() {
  return (
    <section className="border-b border-line bg-surface py-14 sm:py-20 lg:py-24">
      <div className="site-container">
        {/* Two-column layout on desktop, stacked on mobile */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: text side */}
          <div className="flex flex-col items-start lg:col-span-7">
            {/* Eyebrow badge */}
            <div className="hero-animate-1 mb-5 inline-flex items-center gap-2 rounded-lg border border-line bg-white px-3 py-1.5 text-xs font-semibold text-primary">
              <span
                className="h-2 w-2 rounded-full bg-accent"
                aria-hidden="true"
              />
              Official SEE Membership Portal
            </div>

            {/* H1 */}
            <h1 className="hero-animate-1 text-3xl font-bold leading-tight text-primary sm:text-4xl lg:text-5xl">
              Empowering Social Enterprises in Ethiopia
            </h1>

            {/* Subtext */}
            <p className="hero-animate-2 mt-5 max-w-2xl text-base leading-relaxed text-foreground/80 sm:text-lg">
              Register your social enterprise, manage your membership, renew
              annually, and access your membership certificate — all in one
              secure platform.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="hero-animate-3 mt-8 flex flex-wrap items-center gap-3">
              <Link
                href={ROUTES.MEMBERSHIP}
                className="btn-primary px-6 py-3 text-sm sm:text-base"
              >
                <span>Register Your Enterprise</span>
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="2.2"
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
                className="btn-outline px-6 py-3 text-sm sm:text-base"
              >
                Explore Events
              </Link>
            </div>

            {/* Micro Trust Bar */}
            <div className="hero-animate-4 mt-10 grid w-full max-w-lg grid-cols-3 gap-6 border-t border-line pt-6">
              <div>
                <div className="text-sm font-semibold text-primary">4 Categories</div>
                <div className="mt-0.5 text-xs text-foreground/65">9 tailored tiers</div>
              </div>
              <div>
                <div className="text-sm font-semibold text-primary">QR Verified</div>
                <div className="mt-0.5 text-xs text-foreground/65">Unique member ID</div>
              </div>
              <div>
                <div className="text-sm font-semibold text-primary">Annual Renewal</div>
                <div className="mt-0.5 text-xs text-foreground/65">End-to-end online</div>
              </div>
            </div>
          </div>

          {/* Right Column: Verify card side */}
          <div className="hero-animate-4 w-full lg:col-span-5">
            <VerifyCard />
          </div>
        </div>
      </div>
    </section>
  );
}
