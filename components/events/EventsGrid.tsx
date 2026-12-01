"use client";

import { useMemo } from "react";
import { EventItem } from "../../types/event";
import { sortEventsByDateAsc } from "../../lib/event-utils";
import EventCard from "./EventCard";
import EventCardSkeleton from "./EventCardSkeleton";

interface EventsGridProps {
  events?: EventItem[] | null;
  isLoading: boolean;
  error?: unknown;
  onRetry?: () => void;
}

export default function EventsGrid({
  events,
  isLoading,
  error,
  onRetry,
}: EventsGridProps) {
  // Sort events ascending by date (soonest first; undated last)
  const sortedEvents = useMemo(() => {
    if (!events || !Array.isArray(events)) return [];
    return sortEventsByDateAsc(events);
  }, [events]);

  // 1. Loading State
  if (isLoading) {
    return (
      <section aria-label="Loading events" aria-busy="true">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {Array.from({ length: 6 }).map((_, i) => (
            <EventCardSkeleton key={`skeleton-${i}`} />
          ))}
        </div>
      </section>
    );
  }

  // 2. Error State
  if (error) {
    return (
      <div
        role="alert"
        aria-live="polite"
        className="rounded-2xl border border-red-200 bg-red-50/50 p-8 sm:p-12 text-center max-w-xl mx-auto my-8"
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
        <h3 className="text-lg font-bold text-gray-900 mb-2">
          Unable to load events
        </h3>
        <p className="text-sm text-gray-600 mb-6">
          We encountered an issue fetching the latest events. Please try again.
        </p>
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="btn-primary text-sm px-6 py-2.5 rounded-lg"
          >
            Try again
          </button>
        )}
      </div>
    );
  }

  // 3. Empty State
  if (sortedEvents.length === 0) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-gray-200 bg-gray-50/50 p-12 text-center max-w-xl mx-auto my-8"
      >
        <div className="w-12 h-12 rounded-full bg-[#007a6e]/10 text-[#007a6e] flex items-center justify-center mx-auto mb-4">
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
              d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5"
            />
          </svg>
        </div>
        <h3 className="text-lg font-bold text-gray-900 mb-1">No events yet</h3>
        <p className="text-sm text-gray-600">
          Please check back soon for upcoming workshops, summits, and meetups.
        </p>
      </div>
    );
  }

  // 4. Success Grid
  return (
    <section aria-label="Events list">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {sortedEvents.map((event, index) => (
          <EventCard key={event.id} event={event} index={index} />
        ))}
      </div>
    </section>
  );
}
