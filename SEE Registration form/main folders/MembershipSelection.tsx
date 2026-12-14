"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import useSWR from "swr";
import { PrivatePolicyModal } from "@/components/private_policy";
import {
  fetchMembershipTypes,
  formatMembershipFee,
  type BackendMembershipType,
} from "@/lib/membership";
import { ROUTES } from "@/lib/routes";

import { membershipOptions } from "./membershipOptions";
import { membershipSchema } from "./membershipSchema";

export default function MembershipSelection() {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [pendingRegistrationUrl, setPendingRegistrationUrl] = useState<
    string | null
  >(null);
  const panelRef = useRef<HTMLElement | null>(null);

  const { data: liveMemberships, isLoading: loadingMemberships } = useSWR(
    "/memberships",
    fetchMembershipTypes,
    { revalidateOnFocus: false }
  );

  const liveBySubcategory = useMemo(() => {
    const map = new Map<string, BackendMembershipType>();
    for (const item of liveMemberships ?? []) {
      if (item.subcategory) {
        map.set(item.subcategory.trim().toLowerCase(), item);
      }
    }
    return map;
  }, [liveMemberships]);

  const activeCategory = membershipOptions.find(
    (category) => category.id === selectedCategory
  );

  // On mobile, scroll opened panel into view smoothly
  useEffect(() => {
    if (selectedCategory && panelRef.current) {
      if (typeof window !== "undefined" && window.innerWidth < 768) {
        panelRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }, [selectedCategory]);

  // Handle registration navigation for selected category & subcategory
  const handleSubcategoryClick = (
    categoryId: string,
    subcategoryId: string
  ) => {
    const result = membershipSchema.safeParse({
      category: categoryId,
      subcategory: subcategoryId,
    });

    if (!result.success) {
      console.error("Invalid membership selection:", result.error);
      return;
    }

    const params = new URLSearchParams({
      category: result.data.category,
      subcategory: result.data.subcategory,
    });

    setPendingRegistrationUrl(`${ROUTES.REGISTRATION}?${params.toString()}`);
  };

  const handlePrivacyAgreement = () => {
    if (!pendingRegistrationUrl) return;
    router.push(pendingRegistrationUrl);
    setPendingRegistrationUrl(null);
  };

  return (
    <main className="min-h-[75vh] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
      {/* Page Heading */}
      <div className="max-w-3xl mb-10 sm:mb-14">
        <h1 className="hero-animate-1 text-3xl sm:text-4xl md:text-5xl font-extrabold text-black tracking-tight leading-[1.15]">
          Membership
        </h1>
        <p className="hero-animate-2 mt-3 sm:mt-4 text-base sm:text-lg text-gray-600 leading-relaxed">
          Choose the membership category that fits your enterprise or role, and
          join Ethiopia&apos;s growing social enterprise community.
        </p>
      </div>

      {/* Category Section */}
      <section aria-labelledby="membership-category-heading">
        <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="membership-category-heading"
              className="text-xl sm:text-2xl font-bold tracking-tight text-black"
            >
              Select Membership Category
            </h2>
            <p className="mt-1 text-sm sm:text-base text-gray-600">
              Select a category to view its available membership types.
            </p>
          </div>
          <span className="text-xs sm:text-sm font-medium text-gray-500">
            {membershipOptions.length} membership categories
          </span>
        </div>

        {/* 4 category cards in a responsive grid (1 mobile, 2 tablet, 4 desktop) */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {membershipOptions.map((category) => {
            const isSelected = selectedCategory === category.id;

            return (
              <button
                key={category.id}
                type="button"
                aria-expanded={isSelected}
                aria-controls={
                  isSelected ? "membership-subcategory-panel" : undefined
                }
                onClick={() =>
                  setSelectedCategory(isSelected ? null : category.id)
                }
                className={`group flex min-h-[13rem] w-full flex-col items-start rounded-2xl border p-6 text-left shadow-xs transition-all duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007a6e] focus-visible:ring-offset-2 ${
                  isSelected
                    ? "border-[#007a6e] bg-[#f0f8f7] ring-1 ring-[#007a6e] shadow-sm"
                    : "border-gray-200/80 bg-white hover:border-[#007a6e]/40 hover:-translate-y-1 hover:shadow-md"
                }`}
              >
                {/* Title & expand indicator */}
                <div className="flex w-full items-start justify-between gap-3">
                  <h3
                    className={`text-lg font-bold leading-snug transition-colors ${
                      isSelected
                        ? "text-[#007a6e]"
                        : "text-black group-hover:text-[#007a6e]"
                    }`}
                  >
                    {category.title}
                  </h3>
                  <span
                    aria-hidden="true"
                    className={`mt-0.5 flex h-6 w-6 items-center justify-center rounded-full text-base font-bold transition-all duration-200 ${
                      isSelected
                        ? "bg-[#007a6e] text-white rotate-45"
                        : "bg-gray-100 text-gray-500 group-hover:bg-[#007a6e]/10 group-hover:text-[#007a6e]"
                    }`}
                  >
                    +
                  </span>
                </div>

                {/* Description */}
                <p className="mt-2.5 text-sm leading-relaxed text-gray-600">
                  {category.description}
                </p>

                {/* Card footer status */}
                <span
                  className={`mt-auto pt-6 text-xs font-semibold uppercase tracking-wider transition-colors ${
                    isSelected
                      ? "text-[#007a6e]"
                      : "text-gray-400 group-hover:text-gray-600"
                  }`}
                >
                  {isSelected ? "Selected category" : "View membership types"}
                </span>
              </button>
            );
          })}
        </div>

        {/* Membership Types Panel (fades and slides in when a category opens) */}
        {activeCategory && (
          <section
            ref={panelRef}
            id="membership-subcategory-panel"
            aria-labelledby="membership-subcategory-heading"
            className="mt-8 rounded-2xl border border-[#007a6e]/20 bg-[#f0f8f7]/30 p-6 sm:p-8 shadow-sm animate-event-fade-up"
          >
            <div className="mb-6 flex flex-col gap-2 border-b border-gray-200/70 pb-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#007a6e]">
                  Available Membership Types
                </span>
                <h3
                  id="membership-subcategory-heading"
                  className="mt-1 text-xl sm:text-2xl font-bold tracking-tight text-black"
                >
                  {activeCategory.title}
                </h3>
              </div>
              <p className="max-w-xl text-sm text-gray-600">
                Choose the membership type that best describes you or your
                organization.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {activeCategory.subcategories.map((subcategory) => {
                const liveType = liveBySubcategory.get(
                  subcategory.id.toLowerCase()
                );
                const isInactive = liveType ? !liveType.is_active : false;
                const displayTitle = liveType?.title || subcategory.title;
                const displayFee = loadingMemberships
                  ? subcategory.fee
                  : formatMembershipFee(liveType, subcategory.fee);

                return (
                  <article
                    key={subcategory.id}
                    className="flex h-full flex-col rounded-xl border border-gray-200/80 bg-white p-6 shadow-xs transition-all duration-200 hover:border-[#007a6e]/40 hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <h4 className="text-base sm:text-lg font-bold text-black leading-snug">
                      {displayTitle}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-gray-600">
                      {subcategory.description}
                    </p>

                    {/* Fee in a light #007a6e tinted box */}
                    <div className="mt-5 rounded-lg px-3.5 py-2.5 text-sm font-semibold bg-[#007a6e]/10 text-[#007a6e]">
                      {displayFee}
                    </div>

                    {/* Filled #007a6e "Register" button */}
                    <button
                      type="button"
                      disabled={isInactive}
                      onClick={() =>
                        handleSubcategoryClick(
                          activeCategory.id,
                          subcategory.id
                        )
                      }
                      className="btn-primary mt-5 w-full py-2.5 px-4 text-sm font-semibold rounded-lg shadow-xs cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isInactive ? "Currently Unavailable" : "Register"}
                      {!isInactive && (
                        <span aria-hidden="true" className="ml-1.5">
                          →
                        </span>
                      )}
                    </button>
                  </article>
                );
              })}
            </div>
          </section>
        )}
      </section>

      {pendingRegistrationUrl && (
        <PrivatePolicyModal
          onCancel={() => setPendingRegistrationUrl(null)}
          onAgree={handlePrivacyAgreement}
        />
      )}
    </main>
  );
}
