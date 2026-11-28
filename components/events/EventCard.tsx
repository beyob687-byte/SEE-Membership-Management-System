"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { EventItem } from "@/types/event";
import { getEventInitials } from "@/lib/event-utils";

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

  return (
    <article
      style={{ animationDelay: `${staggerDelay}ms` }}
      className="animate-event-fade-up opacity-0 group bg-white rounded-2xl border border-gray-200/80 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200 ease-out flex flex-col h-full overflow-hidden"
    >
      {/* 1. Event Image on top with fixed 16/9 aspect ratio */}
      <div className="relative aspect-[16/9] w-full bg-gray-100 overflow-hidden">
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
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 p-4 text-center">
            <div className="w-12 h-12 rounded-xl bg-[#007a6e]/10 text-[#007a6e] flex items-center justify-center font-bold text-base mb-1.5 shadow-xs">
              {getEventInitials(event.event_name)}
            </div>
            <span className="text-xs font-medium text-gray-400">
              Social Enterprise Ethiopia
            </span>
          </div>
        )}
      </div>

      {/* Content wrapper */}
      <div className="p-5 sm:p-6 flex flex-col flex-1">
        {/* 2. Event name only (no description or other data on the card) */}
        <h3 className="text-lg sm:text-xl font-bold text-black tracking-tight leading-snug line-clamp-2">
          {event.event_name}
        </h3>

        {/* 3. Two buttons at the bottom */}
        <div className="pt-6 mt-auto flex items-center gap-3">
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
