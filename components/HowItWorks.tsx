"use client";

import Link from "next/link";
import { HOW_IT_WORKS_STEPS } from "@/data/content";
import { ROUTES } from "@/lib/routes";
import { useScrollReveal } from "./useScrollReveal";

export default function HowItWorks() {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.2 });

  return (
    <section
      ref={ref}
      aria-labelledby="how-it-works-heading"
      className="border-t border-line bg-surface py-16 sm:py-20"
    >
      <div className="site-container">
        {/* Section Heading */}
        <div
          className={`flex flex-wrap items-end justify-between gap-4 transition-all duration-500 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              Onboarding Journey
            </p>
            <h2 id="how-it-works-heading" className="section-title mt-2">
              How It Works
            </h2>
          </div>

          <Link
            href={ROUTES.MEMBERSHIP}
            className="rounded-sm text-sm font-semibold text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Start Step 1 now →
          </Link>
        </div>

        {/* Clean horizontal row of four numbered steps */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {HOW_IT_WORKS_STEPS.map((step, idx) => (
            <div
              key={step.number}
              style={{
                transitionDelay: isVisible ? `${idx * 90}ms` : "0ms",
              }}
              className={`card card-interactive flex flex-col p-6 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6"
              }`}
            >
              <div className="mb-5 flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted text-sm font-bold text-primary tabular-nums">
                  0{step.number}
                </span>
                <span className="text-xs font-medium text-foreground/50">
                  Step {step.number}
                </span>
              </div>

              <h3 className="text-lg font-semibold text-primary">
                {step.title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-foreground/75">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
