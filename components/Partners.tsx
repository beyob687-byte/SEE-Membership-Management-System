"use client";

import Image from "next/image";
import { PARTNERS } from "../data/content";
import { useScrollReveal } from "./useScrollReveal";

export default function Partners() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      ref={ref}
      aria-label="Partners and Collaborators"
      className={`py-12 sm:py-16 bg-slate-50/70 border-b border-slate-200/70 overflow-hidden transition-all duration-700 ease-out ${
        isVisible
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-8"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Intro sentence */}
        <p className="text-center text-sm sm:text-base md:text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
          We collaborate with government agencies, development partners, academic
          institutions, the private sector, and civil society to strengthen
          Ethiopia&apos;s social enterprise ecosystem.
        </p>

        {/* Marquee Carousel Container */}
        <div className="mt-10 sm:mt-12 relative w-full overflow-hidden marquee-wrapper">
          {/* Subtle side fade gradients matching slate-50 band */}
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 sm:w-24 z-10 bg-gradient-to-r from-slate-50 to-transparent hidden sm:block" />
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 sm:w-24 z-10 bg-gradient-to-l from-slate-50 to-transparent hidden sm:block" />

          {/* Continuous sliding loop */}
          <div className="animate-marquee items-center gap-8 sm:gap-12 py-2">
            {/* First Set of Logos */}
            {PARTNERS.map((partner) => (
              <div
                key={`partner-orig-${partner.id}`}
                className="flex-shrink-0 flex items-center justify-center px-5 py-3 rounded-xl bg-white border border-slate-200/80 shadow-xs grayscale opacity-85 hover:grayscale-0 hover:opacity-100 hover:border-[#007a6e]/30 transition-all duration-200"
              >
                <Image
                  src={partner.logoUrl}
                  alt={partner.alt}
                  width={200}
                  height={60}
                  className="h-9 sm:h-11 w-auto object-contain"
                />
              </div>
            ))}

            {/* Duplicated Set for Seamless Infinite Loop */}
            {PARTNERS.map((partner) => (
              <div
                key={`partner-dup-${partner.id}`}
                aria-hidden="true"
                className="marquee-duplicate flex-shrink-0 flex items-center justify-center px-5 py-3 rounded-xl bg-white border border-slate-200/80 shadow-xs grayscale opacity-85 hover:grayscale-0 hover:opacity-100 hover:border-[#007a6e]/30 transition-all duration-200"
              >
                <Image
                  src={partner.logoUrl}
                  alt=""
                  width={200}
                  height={60}
                  className="h-9 sm:h-11 w-auto object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
