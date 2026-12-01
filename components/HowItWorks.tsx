"use client";

import Link from "next/link";
import { HOW_IT_WORKS_STEPS } from "../data/content";
import { ROUTES } from "../lib/routes";
import { useScrollReveal } from "./useScrollReveal";

export default function HowItWorks() {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.2 });

  return (
    <section
      ref={ref}
      aria-labelledby="how-it-works-heading"
      className="py-16 sm:py-24 bg-slate-50/70 border-t border-slate-200/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div
          className={`flex flex-wrap items-end justify-between gap-4 transition-all duration-500 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#007a6e]">
              Onboarding Journey
            </span>
            <h2
              id="how-it-works-heading"
              className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight"
            >
              How It Works
            </h2>
          </div>

          <Link
            href={ROUTES.MEMBERSHIP}
            className="text-sm font-semibold text-[#007a6e] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007a6e] rounded-sm"
          >
            Start Step 1 now →
          </Link>
        </div>

        {/* Clean horizontal row of four numbered steps (stacked on mobile) */}
        <div className="relative mt-12 sm:mt-16">
          {/* Desktop connecting line */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-11 left-12 right-12 h-0.5 bg-gradient-to-r from-[#007a6e]/30 via-[#007a6e]/20 to-[#007a6e]/40"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
            {HOW_IT_WORKS_STEPS.map((step, idx) => (
              <div
                key={step.number}
                style={{
                  transitionDelay: isVisible ? `${idx * 120}ms` : "0ms",
                }}
                className={`relative flex flex-col p-6 rounded-2xl bg-white border border-slate-200/80 shadow-xs transition-all duration-500 ease-out hover:border-[#007a6e]/40 hover:-translate-y-1 hover:shadow-md ${
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                }`}
              >
                {/* Step Number Badge & Label */}
                <div className="flex items-center justify-between mb-5">
                  <span className="w-11 h-11 rounded-xl bg-[#f0f8f7] border border-[#007a6e]/20 text-lg font-extrabold text-[#007a6e] flex items-center justify-center tabular-nums">
                    0{step.number}
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Step {step.number}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                  {step.title}
                </h3>

                {/* One short line description */}
                <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
