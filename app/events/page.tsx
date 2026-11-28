"use client";

import useSWR from "swr";
import { fetcher } from "@/lib/fecter";
import { normalizeEventsResponse } from "@/lib/event-utils";
import EventsGrid from "@/components/events/EventsGrid";

export default function EventsPage() {
  const { data, error, isLoading, mutate } = useSWR("/api/events", fetcher);

  const events = normalizeEventsResponse(data);

  return (
    <main className="min-h-[75vh] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
      {/* Page Header (Consistent with home page headings) */}
      <div className="max-w-3xl mb-10 sm:mb-14">
        <h1 className="hero-animate-1 text-3xl sm:text-4xl md:text-5xl font-extrabold text-black tracking-tight leading-[1.15]">
          Events
        </h1>
        <p className="hero-animate-2 mt-3 sm:mt-4 text-base sm:text-lg text-gray-600 leading-relaxed">
          Discover upcoming events, workshops and meetups from Social Enterprise Ethiopia.
        </p>
      </div>

      {/* Events Grid */}
      <EventsGrid
        events={events}
        isLoading={isLoading}
        error={error}
        onRetry={() => mutate()}
      />
    </main>
  );
}
