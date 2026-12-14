"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { EventItem } from "@/types/event";
import {
  formatEventDate,
  getEventDateValue,
  getEventInitials,
  getOrganizationName,
} from "@/lib/event-utils";

interface EventCardProps {
  event: EventItem;
  index?: number;
}

export default function EventCard({ event, index = 0 }: EventCardProps) {
  const [imageError, setImageError] = useState(false);

  // Stagger entrance with a sensible cap (up to ~560ms)
  const staggerDelay = Math.min(index * 70, 560);
  const hasValidImage = Boolean(event.image_url) && !imageError;
  const hasRegistrationUrl = Boolean(event.registration_url?.trim());
  const organization = getOrganizationName(event);
  const eventDate = formatEventDate(getEventDateValue(event));

  return (
    <article
      style={{ animationDelay: `${staggerDelay}ms` }}
      className="animate-event-fade-up opacity-0 group bg-white rounded-2xl border border-gray-200/80 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200 ease-out flex flex-col h-full overflow-hidden"
    >
      {/* 1. Event Image on top with fixed 16/9 aspect ratio */}
      <div className="relative aspect-[16/9] w-full bg-gradient-to-br from-[#16324f] via-[#0f3f4c] to-[#007a6e] overflow-hidden">
        {hasValidImage ? (
          <Image
            src={event.image_url!}
            alt={event.event_name || "Event"}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            onError={() => setImageError(true)}
            className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
          />
        ) : (
          /* Clean fallback placeholder */
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#16324f] via-[#0f3f4c] to-[#007a6e] p-4 text-center">
            <div className="w-12 h-12 rounded-xl bg-white/15 text-white flex items-center justify-center font-bold text-base mb-1.5 shadow-xs ring-1 ring-white/20">
              {getEventInitials(event.event_name)}
            </div>
            <span className="text-xs font-medium text-white/75">
              Social Enterprise Ethiopia
            </span>
          </div>
        )}
        {(organization || eventDate) && (
          <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-2 p-4">
            {organization ? (
              <span className="max-w-[65%] truncate rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#16324f] shadow-sm">
                {organization}
              </span>
            ) : <span />}
            {eventDate && (
              <span className="shrink-0 rounded-lg bg-black/40 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-sm">
                {eventDate}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Content wrapper */}
      <div className="p-5 sm:p-6 flex flex-col flex-1">
        {/* Event title and summary */}
        <h3 className="text-lg font-bold text-[#0f172a] tracking-tight leading-snug line-clamp-2">
          {event.event_name}
        </h3>

        {event.description?.trim() && (
          <p className="mt-2 text-xs leading-relaxed text-slate-500 line-clamp-2">
            {event.description.trim()}
          </p>
        )}

        {/* 3. Two buttons at the bottom */}
        <div className="pt-5 mt-auto flex items-center gap-3">
          {/* Register button (filled #007a6e) */}
          {hasRegistrationUrl ? (
            <a
              href={event.registration_url!}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary flex-1 text-sm py-2.5 px-3 rounded-lg text-center"
            >
              Register
            </a>
          ) : (
            <button
              type="button"
              disabled
              title="Registration link unavailable"
              className="btn-primary flex-1 text-sm py-2.5 px-3 rounded-lg"
            >
              Register
            </button>
          )}

          {/* Details button (outlined #007a6e border and text) */}
          <Link
            href={`/events/${event.id}`}
            className="btn-outline flex-1 text-sm py-2.5 px-3 rounded-lg text-center"
          >
            Details
          </Link>
        </div>
      </div>
    </article>
  );
}
