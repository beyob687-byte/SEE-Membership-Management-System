"use client";

import { Suspense, use } from "react";
import EventDetails from "@/components/events/EventDetails";

interface PageProps {
  params: Promise<{ id: string }>;
}

function EventDetailContent({ params }: PageProps) {
  const resolvedParams = use(params);
  return <EventDetails id={resolvedParams.id} />;
}

export default function EventDetailPage({ params }: PageProps) {
  return (
    <main className="min-h-[75vh]">
      <Suspense
        fallback={
          <div
            role="status"
            aria-label="Loading event details"
            className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16"
          >
            <div className="h-6 w-36 rounded-md skeleton-shimmer bg-gray-200 mb-8" />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">
              <div className="aspect-[4/3] sm:aspect-[16/10] w-full rounded-2xl skeleton-shimmer bg-gray-200 shadow-sm" />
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
        }
      >
        <EventDetailContent params={params} />
      </Suspense>
    </main>
  );
}
