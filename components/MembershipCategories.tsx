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
    accent: "bg-[#edf1f2] text-[#163149]",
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
    accent: "bg-[#edf1f2] text-[#163149]",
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
      className="border-t border-line bg-white py-16 sm:py-20"
    >
      <div className="site-container">
        <div
          className={`mb-10 max-w-2xl transition-all duration-500 ease-out ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
        >
          <p className="text-xs font-semibold uppercase tracking-wider text-accent">
            Membership Pathways
          </p>
          <h2 id="membership-categories-heading" className="section-title mt-2">
            Find your place in the SEE community
          </h2>
          <p className="section-lead mt-3">
            Whether you are building an enterprise, supporting the ecosystem, or
            contributing to SEE, learn which membership path fits you.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {membershipCategories.map((category, index) => (
            <Link
              key={category.href}
              href={category.href}
              aria-label={`Learn about ${category.title}`}
              className={`card card-interactive group flex flex-col p-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                isVisible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
              }`}
              style={{ transitionDelay: isVisible ? `${index * 80}ms` : "0ms" }}
            >
              <div className="flex items-center justify-between gap-3">
                <span
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-lg ${category.accent}`}
                >
                  <CategoryIcon name={category.icon} />
                </span>
                <span className="text-xs font-semibold text-foreground/45 tabular-nums">
                  {category.number}
                </span>
              </div>

              <h3 className="mt-5 text-lg font-semibold leading-snug text-primary">
                {category.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-foreground/75">
                {category.description}
              </p>

              <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-primary">
                Explore membership
                <span
                  className="transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                >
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
