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
    <main className="min-h-[75vh] bg-white">
      <section className="border-b border-line bg-surface py-12 sm:py-16">
        <div className="site-container flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              Community &amp; Learning
            </p>
            <h1 className="mt-2 text-3xl font-bold text-primary sm:text-4xl">
              Events
            </h1>
            <p className="mt-3 text-base leading-relaxed text-foreground/75 sm:text-lg">
              Discover upcoming events, workshops, and meetups from Social
              Enterprise Ethiopia.
            </p>
          </div>
          <span className="inline-flex items-center rounded-lg border border-line bg-white px-3.5 py-2 text-xs font-semibold text-primary">
            {isLoading
              ? "Loading events"
              : `${upcomingEventCount} Upcoming ${upcomingEventCount === 1 ? "Event" : "Events"}`}
          </span>
        </div>
      </section>

      <div className="site-container py-12 sm:py-16">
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
