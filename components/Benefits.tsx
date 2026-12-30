"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { BENEFITS } from "@/data/content";
import { ROUTES } from "@/lib/routes";
import { useScrollReveal } from "./useScrollReveal";

export default function Benefits() {
  const [selectedId, setSelectedId] = useState<number>(BENEFITS[0].id);
  const [mobileOpenId, setMobileOpenId] = useState<number | null>(BENEFITS[0].id);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const { ref: sectionRef, isVisible } = useScrollReveal();

  const selectedBenefit =
    BENEFITS.find((b) => b.id === selectedId) || BENEFITS[0];

  const handleSelectBenefit = (id: number) => {
    if (id === selectedId) return;
    setSelectedId(id);
  };

  const handleMobileToggle = (id: number) => {
    setMobileOpenId((prev) => (prev === id ? null : id));
  };

  // Keyboard navigation for tablist
  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    let nextIndex = index;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      nextIndex = (index + 1) % BENEFITS.length;
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      nextIndex = (index - 1 + BENEFITS.length) % BENEFITS.length;
    } else if (e.key === "Home") {
      e.preventDefault();
      nextIndex = 0;
    } else if (e.key === "End") {
      e.preventDefault();
      nextIndex = BENEFITS.length - 1;
    }

    if (nextIndex !== index) {
      handleSelectBenefit(BENEFITS[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="benefits-heading"
      className={`bg-white py-16 sm:py-20 transition-all duration-700 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}
    >
      <div className="site-container">
        {/* Section Heading */}
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent">
            Why Join SEE
          </p>
          <h2 id="benefits-heading" className="section-title mt-2">
            Membership Benefits
          </h2>
        </div>

        {/* ============================================================== */}
        {/* DESKTOP LAYOUT (2 Columns: vertical tabs on left, panel on right) */}
        {/* ============================================================== */}
        <div className="mt-10 hidden items-start gap-8 md:grid md:grid-cols-12 lg:gap-10">
          {/* Left Column: Vertical List of 9 Benefit Titles */}
          <div
            role="tablist"
            aria-orientation="vertical"
            aria-label="Membership Benefits list"
            className="flex flex-col space-y-1 rounded-2xl border border-line bg-surface p-2 md:col-span-5"
          >
            {BENEFITS.map((benefit, index) => {
              const isActive = benefit.id === selectedId;
              return (
                <button
                  key={benefit.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  role="tab"
                  id={`benefit-tab-${benefit.id}`}
                  aria-selected={isActive}
                  aria-controls={`benefit-panel-${benefit.id}`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => handleSelectBenefit(benefit.id)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  className={`group flex cursor-pointer items-center justify-between gap-2 rounded-lg px-4 py-3 text-left text-sm transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    isActive
                      ? "bg-white font-semibold text-primary shadow-sm"
                      : "font-medium text-foreground/70 hover:bg-white/60 hover:text-primary"
                  }`}
                >
                  <span className="block leading-snug">
                    {benefit.id}. {benefit.title}
                  </span>
                  <svg
                    className={`h-4 w-4 shrink-0 transition-all duration-150 ${
                      isActive
                        ? "translate-x-0 text-primary opacity-100"
                        : "-translate-x-1 opacity-0 group-hover:opacity-60"
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="2"
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M8.25 4.5l7.5 7.5-7.5 7.5"
                    />
                  </svg>
                </button>
              );
            })}
          </div>

          {/* Right Column: Sticky Detail Panel */}
          <div className="md:sticky md:top-24 md:col-span-7">
            <div className="card flex min-h-[360px] flex-col justify-between">
              <div
                key={selectedBenefit.id}
                role="tabpanel"
                id={`benefit-panel-${selectedBenefit.id}`}
                aria-labelledby={`benefit-tab-${selectedBenefit.id}`}
                tabIndex={0}
                className="benefit-panel-enter rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex items-center rounded-md bg-muted px-2.5 py-1 text-xs font-semibold text-primary">
                    Benefit {selectedBenefit.id} of {BENEFITS.length}
                  </span>

                  {/* Progress Dots */}
                  <div className="flex items-center gap-1" aria-hidden="true">
                    {BENEFITS.map((b) => (
                      <span
                        key={b.id}
                        className={`h-1.5 rounded-full transition-all duration-200 ${
                          b.id === selectedBenefit.id
                            ? "w-5 bg-primary"
                            : "w-1.5 bg-primary/20"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <h3 className="mt-5 text-2xl font-semibold leading-snug text-primary">
                  {selectedBenefit.title}
                </h3>

                <p className="mt-4 text-base leading-relaxed text-foreground/80">
                  {selectedBenefit.description}
                </p>
              </div>

              <div className="mt-8 flex items-center justify-between gap-4 border-t border-line pt-5">
                <span className="text-xs text-foreground/60">
                  Included across SEE membership pathways
                </span>
                <Link
                  href={ROUTES.MEMBERSHIP}
                  className="rounded-sm text-sm font-semibold text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  Apply for Membership →
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* ============================================================== */}
        {/* MOBILE LAYOUT (Accordion where each title expands) */}
        {/* ============================================================== */}
        <div className="mt-8 space-y-3 md:hidden">
          {BENEFITS.map((benefit) => {
            const isOpen = mobileOpenId === benefit.id;
            return (
              <div
                key={benefit.id}
                className="overflow-hidden rounded-xl border border-line bg-white"
              >
                <button
                  type="button"
                  onClick={() => handleMobileToggle(benefit.id)}
                  aria-expanded={isOpen}
                  aria-controls={`mobile-panel-${benefit.id}`}
                  className={`flex w-full items-center justify-between px-5 py-4 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-primary ${
                    isOpen ? "bg-muted text-primary" : "text-foreground"
                  }`}
                >
                  <span className="pr-3 text-base font-semibold">
                    {benefit.id}. {benefit.title}
                  </span>
                  <svg
                    className={`h-5 w-5 shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-primary" : "text-foreground/45"
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="2"
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                    />
                  </svg>
                </button>

                <div
                  id={`mobile-panel-${benefit.id}`}
                  className={`grid transition-all duration-200 ease-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="border-t border-line bg-white px-5 pb-5 pt-3 text-sm leading-relaxed text-foreground/80">
                      {benefit.description}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
