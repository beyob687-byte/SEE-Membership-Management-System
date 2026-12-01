"use client";

import Link from "next/link";
import type { MemberProfileBundle } from "@/types/profile";
import { formatProfileDate } from "@/lib/profile";
import StatusBadge from "./StatusBadge";

interface ProfileEventsTabProps {
  profile: MemberProfileBundle;
  onOpenEventRequestModal: () => void;
}

export default function ProfileEventsTab({
  profile,
  onOpenEventRequestModal,
}: ProfileEventsTabProps) {
  return (
    <div className="benefit-panel-enter space-y-6">
      {/* Event Creation Requests */}
      <section className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Event Creation Requests
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Submit event proposals to SEE administrators and track approval status.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenEventRequestModal}
            className="btn-primary text-xs px-4 py-2.5 rounded-[10px] cursor-pointer"
          >
            + Submit Event Request
          </button>
        </div>

        {profile.eventRequests.length === 0 ? (
          <div className="py-10 text-center">
            <p className="text-sm font-semibold text-slate-800">
              No event requests submitted yet
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Propose a workshop, demo day, or meetup for SEE administrator review.
            </p>
          </div>
        ) : (
          <div className="mt-4 space-y-3">
            {profile.eventRequests.map((req) => (
              <article
                key={req.id}
                className="rounded-xl border border-slate-200/80 p-4 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 hover:border-[#007a6e]/35 transition-colors"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-mono text-slate-400">
                      {req.id}
                    </span>
                    <StatusBadge variant={req.status} />
                    <span className="text-[11px] text-slate-400">
                      · Submitted {req.submittedAt}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-slate-900 pt-0.5">
                    {req.eventName}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {req.description}
                  </p>

                  <p className="text-xs text-slate-500">
                    Proposed Date:{" "}
                    <strong className="text-slate-700">
                      {formatProfileDate(req.proposedDate)}
                    </strong>
                    {req.adminNote && (
                      <>
                        {" · "}
                        <span className="text-slate-600">{req.adminNote}</span>
                      </>
                    )}
                  </p>
                </div>

                {req.status === "changes_requested" && (
                  <button
                    type="button"
                    onClick={onOpenEventRequestModal}
                    className="btn-outline text-xs px-3 py-1.5 rounded-lg shrink-0 cursor-pointer"
                  >
                    Revise &amp; Resubmit
                  </button>
                )}
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Event Participation History */}
      <section className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs">
        <div className="flex items-center justify-between gap-2 mb-4">
          <h2 className="text-base font-bold text-slate-900">
            Event Participation History
          </h2>
          <Link
            href="/events"
            className="text-xs font-semibold text-[#007a6e] hover:underline"
          >
            Browse all events →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {profile.eventParticipation.map((item) => (
            <article
              key={item.id}
              className="rounded-xl border border-slate-200/80 p-4 flex flex-col justify-between hover:border-[#007a6e]/30 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="font-semibold text-[#007a6e]">{item.date}</span>
                  <StatusBadge variant={item.status} />
                </div>
                <h3 className="text-sm font-bold text-slate-900 mt-2 leading-snug">
                  {item.eventName}
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Host: {item.organizationName}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-slate-600 font-medium">{item.role}</span>
                <Link
                  href={item.eventHref || "/events"}
                  className="font-semibold text-[#007a6e] hover:underline"
                >
                  View Event →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
