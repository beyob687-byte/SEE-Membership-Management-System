"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import useSWR from "swr";
import { fetcher } from "@/lib/fecter";
import { EventItem } from "@/types/event";
import {
  formatEventDate,
  getEventInitials,
  getOrganizationName,
  normalizeEventsResponse,
} from "@/lib/event-utils";

interface EventDetailsProps {
  id: string;
}

export default function EventDetails({ id }: EventDetailsProps) {
  const { data, error, isLoading, mutate } = useSWR("/api/events", fetcher);
  const [imageError, setImageError] = useState(false);

  const events = normalizeEventsResponse(data);
  const event = events.find((e: EventItem) => String(e.id) === String(id));

  // 1. Loading State
  if (isLoading) {
    return (
      <div
        role="status"
        aria-label="Loading event details"
        aria-busy="true"
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16"
      >
        {/* Back link skeleton */}
        <div className="h-6 w-36 rounded-md skeleton-shimmer bg-gray-200 mb-8" />

        {/* Two-column layout skeleton */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">
          {/* Image skeleton */}
          <div className="aspect-[4/3] sm:aspect-[16/10] w-full rounded-2xl skeleton-shimmer bg-gray-200 shadow-sm" />

          {/* Info skeleton */}
          <div className="space-y-6">
            <div className="h-4 w-32 rounded skeleton-shimmer bg-gray-200" />
            <div className="h-9 w-4/5 rounded-md skeleton-shimmer bg-gray-200" />
            <div className="h-5 w-48 rounded skeleton-shimmer bg-gray-200" />
            <div className="space-y-3 pt-4">
              <div className="h-4 w-full rounded skeleton-shimmer bg-gray-200" />
              <div className="h-4 w-full rounded skeleton-shimmer bg-gray-200" />
              <div className="h-4 w-3/4 rounded skeleton-shimmer bg-gray-200" />
            </div>
            <div className="h-12 w-48 rounded-xl skeleton-shimmer bg-gray-200 pt-4" />
          </div>
        </div>
        <span className="sr-only">Loading event details...</span>
      </div>
    );
  }

  // 2. Error State
  if (error) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <div
          role="alert"
          aria-live="polite"
          className="rounded-2xl border border-red-200 bg-red-50/50 p-8 sm:p-12 max-w-lg mx-auto"
        >
          <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto mb-4">
            <svg
              className="w-6 h-6"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z"
              />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            Failed to load event details
          </h2>
          <p className="text-sm text-gray-600 mb-6">
            We encountered an error loading this event. Please try again.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => mutate()}
              className="btn-primary text-sm px-5 py-2.5 rounded-lg"
            >
              Retry
            </button>
            <Link
              href="/events"
              className="btn-outline text-sm px-5 py-2.5 rounded-lg"
            >
              Back to events
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // 3. Not Found State
  if (!event) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <div
          role="status"
          aria-live="polite"
          className="rounded-2xl border border-gray-200 bg-gray-50/60 p-8 sm:p-12 max-w-lg mx-auto"
        >
          <div className="w-12 h-12 rounded-full bg-gray-100 text-gray-500 flex items-center justify-center mx-auto mb-4">
            <svg
              className="w-6 h-6"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
              />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Event not found
          </h2>
          <p className="text-sm text-gray-600 mb-6">
            The event you are looking for does not exist or may have been removed.
          </p>
          <Link
            href="/events"
            className="btn-primary text-sm px-6 py-2.5 rounded-lg inline-flex"
          >
            Back to events
          </Link>
        </div>
      </div>
    );
  }

  // 4. Success State
  const formattedDate = formatEventDate(event.event_Date);
  const organizationName = getOrganizationName(event);
  const hasValidImage = Boolean(event.image_url) && !imageError;
  const hasRegistrationUrl = Boolean(event.registration_url?.trim());

  return (
    <article className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      {/* "Back to events" link at the top with left-nudging arrow on hover */}
      <div className="mb-8">
        <Link
          href="/events"
          className="group inline-flex items-center text-sm font-semibold text-gray-600 hover:text-[#007a6e] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007a6e] rounded-md px-1 py-0.5"
        >
          <svg
            className="w-4 h-4 mr-2 transition-transform duration-200 ease-out group-hover:-translate-x-1"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="2.5"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
            />
          </svg>
          Back to events
        </Link>
      </div>

      {/* Two-column layout on desktop: image on one side, info on the other */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">
        {/* Left column: Large event image */}
        <div className="animate-event-fade-up opacity-0 rounded-2xl overflow-hidden border border-gray-200/80 shadow-sm bg-gray-50 relative aspect-[4/3] sm:aspect-[16/10] w-full">
          {hasValidImage ? (
            <Image
              src={event.image_url!}
              alt={event.event_name || "Event Image"}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              onError={() => setImageError(true)}
              className="object-cover"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-gray-50 to-gray-100">
              <div className="w-16 h-16 rounded-2xl bg-[#007a6e]/10 text-[#007a6e] flex items-center justify-center font-bold text-xl mb-3 shadow-xs">
                {getEventInitials(event.event_name)}
              </div>
              <span className="text-sm font-medium text-gray-500">
                Social Enterprise Ethiopia
              </span>
            </div>
          )}
        </div>

        {/* Right column: Event information */}
        <div
          style={{ animationDelay: "100ms" }}
          className="animate-event-fade-up opacity-0 flex flex-col"
        >
          {/* Metadata badges (Organizer & Date) */}
          <div className="flex flex-wrap items-center gap-3 mb-4">
            {organizationName && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-[#007a6e]/10 text-[#007a6e]">
                {organizationName}
              </span>
            )}
            {formattedDate && (
              <span className="inline-flex items-center text-xs font-medium text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
                <svg
                  className="w-3.5 h-3.5 mr-1.5 text-gray-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5"
                  />
                </svg>
                {formattedDate}
              </span>
            )}
          </div>

          {/* Event name as H1 */}
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-black tracking-tight leading-[1.2]">
            {event.event_name}
          </h1>

          {/* Full description (preserving line breaks) */}
          {event.description && (
            <div className="mt-6 pt-6 border-t border-gray-100">
              <h2 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">
                About this event
              </h2>
              <p className="text-base sm:text-lg text-gray-700 leading-relaxed whitespace-pre-line">
                {event.description}
              </p>
            </div>
          )}

          {/* Register Button */}
          <div className="mt-8 sm:mt-10 pt-6 border-t border-gray-100">
            {hasRegistrationUrl ? (
              <a
                href={event.registration_url!}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-base sm:text-lg px-8 py-3.5 rounded-xl shadow-md inline-flex items-center justify-center w-full sm:w-auto"
              >
                Register
                <svg
                  className="w-4 h-4 ml-2"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="2.5"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                  />
                </svg>
              </a>
            ) : (
              <button
                type="button"
                disabled
                title="Registration link unavailable"
                className="btn-primary text-base sm:text-lg px-8 py-3.5 rounded-xl shadow-md w-full sm:w-auto"
              >
                Registration Closed
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
