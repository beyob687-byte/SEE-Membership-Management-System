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
      className="animate-event-fade-up card-interactive group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white opacity-0 shadow-[0_3px_18px_-12px_rgba(22,49,73,0.16)]"
    >
      {/* 1. Event Image on top with fixed 16/9 aspect ratio */}
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-primary">
        {hasValidImage ? (
          <Image
            src={event.image_url!}
            alt={event.event_name || "Event"}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            onError={() => setImageError(true)}
            className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          /* Clean fallback placeholder */
          <div className="flex h-full w-full flex-col items-center justify-center bg-primary p-4 text-center">
            <div className="mb-1.5 flex h-12 w-12 items-center justify-center rounded-lg bg-white/15 text-base font-semibold text-white ring-1 ring-white/20">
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
              <span className="max-w-[65%] truncate rounded-md bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-primary shadow-sm">
                {organization}
              </span>
            ) : <span />}
            {eventDate && (
              <span className="shrink-0 rounded-md bg-primary/85 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                {eventDate}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Content wrapper */}
      <div className="flex flex-1 flex-col p-6">
        {/* Event title and summary */}
        <h3 className="line-clamp-2 text-lg font-semibold leading-snug text-primary">
          {event.event_name}
        </h3>

        {event.description?.trim() && (
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-foreground/75">
            {event.description.trim()}
          </p>
        )}

        {/* 3. Two buttons at the bottom */}
        <div className="mt-auto flex items-center gap-3 pt-5">
          {hasRegistrationUrl ? (
            <a
              href={event.registration_url!}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary flex-1 px-3 py-2.5 text-center text-sm"
            >
              Register
            </a>
          ) : (
            <button
              type="button"
              disabled
              title="Registration link unavailable"
              className="btn-primary flex-1 px-3 py-2.5 text-sm"
            >
              Register
            </button>
          )}

          <Link
            href={`/events/${event.id}`}
            className="btn-outline flex-1 px-3 py-2.5 text-center text-sm"
          >
            Details
          </Link>
        </div>
      </div>
    </article>
  );
}
