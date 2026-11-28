"use client";

import { HOW_IT_WORKS_STEPS } from "@/data/content";
import { useScrollReveal } from "./useScrollReveal";

export default function HowItWorks() {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.2 });

  return (
    <section
      ref={ref}
      aria-labelledby="how-it-works-heading"
      className="py-16 sm:py-24 bg-white border-t border-gray-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div
          className={`max-w-3xl transition-all duration-500 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <h2
            id="how-it-works-heading"
            className="text-3xl sm:text-4xl font-extrabold text-black tracking-tight"
          >
            How It Works
          </h2>
        </div>

        {/* Clean horizontal row of four numbered steps (stacked on mobile) */}
        {/* TEXT AND NUMBERS ONLY, NO ICONS */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-8">
          {HOW_IT_WORKS_STEPS.map((step, idx) => (
            <div
              key={step.number}
              style={{
                transitionDelay: isVisible ? `${idx * 120}ms` : "0ms",
              }}
              className={`flex flex-col p-6 rounded-2xl bg-gray-50/60 border border-gray-100 transition-all duration-500 ease-out hover:border-[#007a6e]/30 hover:bg-[#f0f8f7]/30 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              {/* Number only */}
              <div className="flex items-center justify-between mb-4">
                <span className="text-3xl sm:text-4xl font-extrabold text-[#007a6e] tracking-tight">
                  0{step.number}
                </span>
                <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Step {step.number}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-lg sm:text-xl font-bold text-black tracking-tight">
                {step.title}
              </h3>

              {/* One short line description */}
              <p className="mt-2 text-sm sm:text-base text-gray-600 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
