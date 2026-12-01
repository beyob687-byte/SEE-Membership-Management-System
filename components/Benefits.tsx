"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { BENEFITS } from "../data/content";
import { ROUTES } from "../lib/routes";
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
      className={`py-16 sm:py-24 bg-white transition-all duration-700 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-widest text-[#007a6e]">
            Why Join SEE
          </span>
          <h2
            id="benefits-heading"
            className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight"
          >
            Membership Benefits
          </h2>
        </div>

        {/* ============================================================== */}
        {/* DESKTOP LAYOUT (2 Columns: vertical tabs on left, panel on right) */}
        {/* ============================================================== */}
        <div className="hidden md:grid md:grid-cols-12 gap-8 lg:gap-12 mt-10 lg:mt-12 items-start">
          {/* Left Column: Vertical List of 9 Benefit Titles */}
          <div
            role="tablist"
            aria-orientation="vertical"
            aria-label="Membership Benefits list"
            className="md:col-span-5 flex flex-col space-y-1.5"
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
                  className={`group text-left px-4 py-3.5 rounded-xl border-l-4 transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007a6e] flex items-center justify-between gap-2 cursor-pointer ${
                    isActive
                      ? "border-[#007a6e] bg-[#f0f8f7] text-[#007a6e] font-bold shadow-xs"
                      : "border-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-50 font-medium"
                  }`}
                >
                  <span className="text-[15px] leading-snug block">
                    {benefit.id}. {benefit.title}
                  </span>
                  <svg
                    className={`w-4 h-4 flex-shrink-0 transition-all duration-200 ${
                      isActive
                        ? "opacity-100 translate-x-0 text-[#007a6e]"
                        : "opacity-0 -translate-x-1 group-hover:opacity-60"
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
          <div className="md:col-span-7 md:sticky md:top-28">
            <div className="bg-gradient-to-br from-white to-[#f0f8f7] border border-[#007a6e]/20 rounded-2xl p-8 lg:p-11 min-h-[380px] flex flex-col justify-between shadow-sm">
              <div
                key={selectedBenefit.id}
                role="tabpanel"
                id={`benefit-panel-${selectedBenefit.id}`}
                aria-labelledby={`benefit-tab-${selectedBenefit.id}`}
                tabIndex={0}
                className="benefit-panel-enter focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007a6e] rounded-xl"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold uppercase tracking-wider bg-[#007a6e]/10 text-[#007a6e]">
                    Benefit #{selectedBenefit.id} of {BENEFITS.length}
                  </span>

                  {/* Progress Dots */}
                  <div className="flex items-center gap-1" aria-hidden="true">
                    {BENEFITS.map((b) => (
                      <span
                        key={b.id}
                        className={`h-1.5 rounded-full transition-all duration-200 ${
                          b.id === selectedBenefit.id
                            ? "w-5 bg-[#007a6e]"
                            : "w-1.5 bg-[#007a6e]/20"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-5 leading-snug">
                  {selectedBenefit.title}
                </h3>

                <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
                  {selectedBenefit.description}
                </p>
              </div>

              <div className="mt-8 pt-5 border-t border-[#007a6e]/15 flex items-center justify-between gap-4">
                <span className="text-xs text-slate-500">
                  Included across SEE membership pathways
                </span>
                <Link
                  href={ROUTES.MEMBERSHIP}
                  className="text-xs font-bold text-[#007a6e] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007a6e] rounded-sm"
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
        <div className="md:hidden mt-8 space-y-3">
          {BENEFITS.map((benefit) => {
            const isOpen = mobileOpenId === benefit.id;
            return (
              <div
                key={benefit.id}
                className="border border-slate-200 rounded-xl overflow-hidden bg-white shadow-xs transition-colors duration-150"
              >
                <button
                  type="button"
                  onClick={() => handleMobileToggle(benefit.id)}
                  aria-expanded={isOpen}
                  aria-controls={`mobile-panel-${benefit.id}`}
                  className={`w-full flex items-center justify-between text-left px-5 py-4 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007a6e] ${
                    isOpen ? "bg-[#f0f8f7] text-[#007a6e]" : "text-slate-900"
                  }`}
                >
                  <span
                    className={`text-base pr-3 ${
                      isOpen ? "font-bold" : "font-semibold"
                    }`}
                  >
                    {benefit.id}. {benefit.title}
                  </span>
                  {/* Rotating chevron */}
                  <svg
                    className={`w-5 h-5 flex-shrink-0 transition-transform duration-200 ease-out ${
                      isOpen ? "rotate-180 text-[#007a6e]" : "text-slate-400"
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

                {/* Smooth height accordion collapse */}
                <div
                  id={`mobile-panel-${benefit.id}`}
                  className={`grid transition-all duration-200 ease-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 pb-5 pt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed border-t border-slate-100 bg-white">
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
