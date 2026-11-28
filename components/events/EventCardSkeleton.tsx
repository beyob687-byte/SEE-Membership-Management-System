export default function EventCardSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading event card"
      className="bg-white rounded-2xl border border-gray-200/80 shadow-sm flex flex-col h-full overflow-hidden"
    >
      {/* 16/9 Image skeleton */}
      <div className="relative aspect-[16/9] w-full skeleton-shimmer bg-gray-200" />

      {/* Content wrapper */}
      <div className="p-5 sm:p-6 flex flex-col flex-1">
        {/* Title skeleton lines */}
        <div className="space-y-2.5">
          <div className="h-5 w-4/5 rounded-md skeleton-shimmer bg-gray-200" />
          <div className="h-5 w-3/5 rounded-md skeleton-shimmer bg-gray-200" />
        </div>

        {/* Buttons skeleton */}
        <div className="pt-6 mt-auto flex items-center gap-3">
          <div className="h-10 flex-1 rounded-lg skeleton-shimmer bg-gray-200" />
          <div className="h-10 flex-1 rounded-lg skeleton-shimmer bg-gray-200" />
        </div>
      </div>
      <span className="sr-only">Loading event...</span>
    </div>
  );
}
