"use client";

import useSWR from "swr";
import { apiFetch } from "@/lib/api";
import {
  normalizeEventsResponse,
  sortEventsByDateAsc,
} from "@/lib/event-utils";
import EventsGrid from "@/components/events/EventsGrid";
import type { EventItem } from "@/types/event";

const fetchEventsList = () =>
  apiFetch<EventItem[] | { events: EventItem[] }>("/events", { auth: false });

export default function EventsPage() {
  const { data, error, isLoading, mutate } = useSWR(
    "/events",
    fetchEventsList
  );

  const events = normalizeEventsResponse(data);
  const upcomingEventCount = sortEventsByDateAsc(events).length;

  return (
    <main className="min-h-[75vh] bg-[radial-gradient(ellipse_75%_55%_at_85%_0%,rgba(22, 49, 73,0.07),transparent_70%),#fff]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#163149]">
              Community &amp; Learning
            </span>
            <h1 className="hero-animate-1 mt-1 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0f172a]">
              Events
            </h1>
            <p className="hero-animate-2 mt-2.5 text-sm sm:text-base leading-relaxed text-slate-600">
              Discover upcoming events, workshops and meetups from Social
              Enterprise Ethiopia.
            </p>
          </div>
          <span className="inline-flex items-center rounded-lg border border-[#163149]/20 bg-[#edf1f2] px-3 py-1.5 text-xs font-semibold text-[#163149]">
            {isLoading
              ? "Loading events"
              : `${upcomingEventCount} Upcoming ${upcomingEventCount === 1 ? "Event" : "Events"}`}
          </span>
        </div>

        <EventsGrid
          events={events}
          isLoading={isLoading}
          error={error}
          onRetry={() => mutate()}
        />
      </div>
    </main>
  );
}
