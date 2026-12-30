"use client";

import Image from "next/image";
import { PARTNERS } from "@/data/content";
import { useScrollReveal } from "./useScrollReveal";

export default function Partners() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      ref={ref}
      aria-label="Partners and Collaborators"
      className={`overflow-hidden border-b border-line bg-white py-14 sm:py-16 transition-all duration-700 ease-out ${
        isVisible
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-6"
      }`}
    >
      <div className="site-container">
        <div className="mb-10 text-center">
          <h2 className="section-title">Development Partners</h2>
          <p className="section-lead mx-auto mt-3 max-w-2xl">
            We collaborate with government agencies, development partners,
            academic institutions, the private sector, and civil society to
            strengthen Ethiopia&apos;s social enterprise ecosystem.
          </p>
        </div>

        {/* Marquee Carousel Container */}
        <div className="marquee-wrapper relative w-full overflow-hidden">
          <div className="pointer-events-none absolute bottom-0 left-0 top-0 z-10 hidden w-16 bg-gradient-to-r from-white to-transparent sm:block sm:w-24" />
          <div className="pointer-events-none absolute bottom-0 right-0 top-0 z-10 hidden w-16 bg-gradient-to-l from-white to-transparent sm:block sm:w-24" />

          {/* Continuous sliding loop */}
          <div className="animate-marquee items-center gap-10 py-2 sm:gap-14">
            {/* First Set of Logos */}
            {PARTNERS.map((partner) => (
              <div
                key={`partner-orig-${partner.id}`}
                className="flex h-20 shrink-0 items-center justify-center px-3 opacity-85 transition-opacity duration-200 hover:opacity-100"
              >
                <Image
                  src={partner.logoUrl}
                  alt={partner.alt}
                  width={200}
                  height={60}
                  className="h-10 w-auto object-contain sm:h-12"
                />
              </div>
            ))}

            {/* Duplicated Set for Seamless Infinite Loop */}
            {PARTNERS.map((partner) => (
              <div
                key={`partner-dup-${partner.id}`}
                aria-hidden="true"
                className="marquee-duplicate flex h-20 shrink-0 items-center justify-center px-3 opacity-85 transition-opacity duration-200 hover:opacity-100"
              >
                <Image
                  src={partner.logoUrl}
                  alt=""
                  width={200}
                  height={60}
                  className="h-10 w-auto object-contain sm:h-12"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
