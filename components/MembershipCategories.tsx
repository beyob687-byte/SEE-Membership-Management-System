"use client";

import Link from "next/link";
import { useScrollReveal } from "./useScrollReveal";

const membershipCategories = [
  {
    number: "01",
    title: "Enterprise Members",
    description:
      "For social enterprises at different stages of growth, from early-stage ventures to established businesses.",
    href: "/about#enterprise-members",
    icon: "enterprise",
    accent: "bg-[#f0f8f7] text-[#007a6e]",
  },
  {
    number: "02",
    title: "Individual Members",
    description:
      "For students, professionals, researchers, and people who want to contribute to social enterprise.",
    href: "/about#individual-members",
    icon: "individual",
    accent: "bg-[#edf4fa] text-[#16324f]",
  },
  {
    number: "03",
    title: "Institutional Members",
    description:
      "For institutions and ecosystem organizations working to support social enterprises in Ethiopia.",
    href: "/about#institutional-members",
    icon: "institutional",
    accent: "bg-[#f0f8f7] text-[#007a6e]",
  },
  {
    number: "04",
    title: "Founding & Honorary Members",
    description:
      "Recognizing people and organizations whose contributions helped establish and advance SEE.",
    href: "/about#founding-honorary-members",
    icon: "recognition",
    accent: "bg-[#fbf5e9] text-[#9a6700]",
  },
] as const;

function CategoryIcon({ name }: { name: (typeof membershipCategories)[number]["icon"] }) {
  const sharedProps = {
    className: "h-6 w-6",
    fill: "none",
    viewBox: "0 0 24 24",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  if (name === "enterprise") {
    return (
      <svg {...sharedProps}>
        <path d="M3.75 21h16.5M5.25 21V5.75A2.25 2.25 0 0 1 7.5 3.5h9a2.25 2.25 0 0 1 2.25 2.25V21M9 7.5h.01M15 7.5h.01M9 11.25h.01M15 11.25h.01M10 21v-4.5a2 2 0 0 1 4 0V21" />
      </svg>
    );
  }

  if (name === "individual") {
    return (
      <svg {...sharedProps}>
        <path d="M16 19.5v-1.25a3.25 3.25 0 0 0-3.25-3.25h-5.5A3.25 3.25 0 0 0 4 18.25v1.25M10 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM16 4.25a3.5 3.5 0 0 1 0 6.75M17.5 15h.25A3.25 3.25 0 0 1 21 18.25v1.25" />
      </svg>
    );
  }

  if (name === "institutional") {
    return (
      <svg {...sharedProps}>
        <path d="m3 9 9-5 9 5M4.5 10.5h15M5.5 19.5h13M7 10.5v9M12 10.5v9M17 10.5v9M3.5 21h17" />
      </svg>
    );
  }

  return (
    <svg {...sharedProps}>
      <path d="m12 3 2.75 5.57 6.15.89-4.45 4.34 1.05 6.13L12 17.04l-5.5 2.89 1.05-6.13L3.1 9.46l6.15-.89L12 3Z" />
    </svg>
  );
}

export default function MembershipCategories() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>({ threshold: 0.12 });

  return (
    <section
      ref={ref}
      aria-labelledby="membership-categories-heading"
      className="overflow-hidden border-t border-slate-200/70 bg-slate-50/70 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={`mb-9 max-w-3xl transition-all duration-500 ease-out sm:mb-12 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
        >
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#007a6e]">
            Membership pathways
          </span>
          <h2
            id="membership-categories-heading"
            className="mt-2 text-3xl font-extrabold tracking-tight text-[#16324f] sm:text-4xl"
          >
            Find your place in the SEE community
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Whether you are building an enterprise, supporting the ecosystem, or contributing to SEE, learn which membership path fits you.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-4">
          {membershipCategories.map((category, index) => (
            <Link
              key={category.href}
              href={category.href}
              aria-label={`Learn about ${category.title}`}
              className={`group relative flex min-h-[17rem] flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#007a6e]/40 hover:shadow-xl hover:shadow-[#16324f]/10 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007a6e] focus-visible:ring-offset-2 sm:p-6 ${
                isVisible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
              }`}
              style={{ transitionDelay: isVisible ? `${index * 90}ms` : "0ms" }}
            >
              <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-[#007a6e] to-[#72c8bd] transition-transform duration-300 group-hover:scale-x-100 group-focus-visible:scale-x-100" />

              <div className="flex items-start justify-between gap-3">
                <span className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${category.accent}`}>
                  <CategoryIcon name={category.icon} />
                </span>
                <span className="flex items-center gap-2 pt-1 text-[11px] font-bold tracking-[0.12em] text-slate-400">
                  {category.number}
                  <span className="grid h-8 w-8 place-items-center rounded-full border border-slate-200 text-base text-[#007a6e] transition-all duration-300 group-hover:rotate-45 group-hover:border-[#007a6e] group-hover:bg-[#007a6e] group-hover:text-white group-focus-visible:rotate-45">
                    ↗
                  </span>
                </span>
              </div>

              <h3 className="mt-6 text-lg font-bold leading-snug tracking-tight text-[#16324f] transition-colors group-hover:text-[#007a6e] sm:text-xl">
                {category.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                {category.description}
              </p>

              <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-[#007a6e]">
                Explore this membership
                <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
                  →
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
