"use client";

import Link from "next/link";
import useSWR from "swr";
import { apiFetch } from "@/lib/api";
import {
  formatEventDate,
  getEventDateValue,
  getOrganizationName,
  normalizeEventsResponse,
  sortEventsByDateAsc,
} from "@/lib/event-utils";
import { ROUTES } from "@/lib/routes";
import type { EventItem } from "@/types/event";

const fetchPublicEvents = () =>
  apiFetch<EventItem[]>("/events", { auth: false });

export default function ProfileEventsTab() {
  const { data, isLoading, error, mutate } = useSWR(
    "/events",
    fetchPublicEvents,
    { revalidateOnFocus: false }
  );

  const events = sortEventsByDateAsc(normalizeEventsResponse(data));

  return (
    <div className="benefit-panel-enter space-y-6">
      <section className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Upcoming SEE Events
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Workshops, networking sessions, and ecosystem events published by
              Social Enterprise Ethiopia.
            </p>
          </div>
          <Link
            href={ROUTES.EVENTS}
            className="text-xs font-semibold text-[#007a6e] hover:underline"
          >
            View all events →
          </Link>
        </div>

        {isLoading && (
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            {[0, 1].map((idx) => (
              <div
                key={idx}
                className="h-32 rounded-xl border border-slate-100 skeleton-shimmer bg-slate-100"
              />
            ))}
          </div>
        )}

        {!isLoading && error && (
          <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 p-4 text-xs text-rose-800 flex items-center justify-between gap-3">
            <span>Unable to load events right now.</span>
            <button
              type="button"
              onClick={() => mutate()}
              className="btn-outline bg-white text-xs px-3 py-1.5 rounded-lg cursor-pointer"
            >
              Retry
            </button>
          </div>
        )}

        {!isLoading && !error && events.length === 0 && (
          <div className="py-10 text-center">
            <p className="text-sm font-semibold text-slate-800">
              No upcoming events right now
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Check back soon for new SEE workshops, demo days, and networking
              sessions.
            </p>
          </div>
        )}

        {!isLoading && !error && events.length > 0 && (
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            {events.slice(0, 6).map((event) => {
              const dateLabel = formatEventDate(getEventDateValue(event));
              const orgName = getOrganizationName(event);

              return (
                <article
                  key={event.id}
                  className="rounded-xl border border-slate-200/80 p-4 flex flex-col justify-between hover:border-[#007a6e]/35 transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="font-semibold text-[#007a6e]">
                        {dateLabel || "Date TBA"}
                      </span>
                      {orgName && (
                        <span className="text-slate-500 truncate max-w-[60%]">
                          {orgName}
                        </span>
                      )}
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 mt-2 leading-snug">
                      {event.event_name}
                    </h3>
                    {event.description && (
                      <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                        {event.description}
                      </p>
                    )}
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                    <Link
                      href={`/events/${event.id}`}
                      className="font-semibold text-[#007a6e] hover:underline"
                    >
                      View Details →
                    </Link>
                    {event.registration_url && (
                      <a
                        href={event.registration_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-slate-700 hover:text-[#007a6e]"
                      >
                        Register ↗
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
