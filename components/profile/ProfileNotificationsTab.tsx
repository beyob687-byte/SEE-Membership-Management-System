"use client";

import type { MemberNotificationItem } from "@/types/profile";

interface ProfileNotificationsTabProps {
  notifications: MemberNotificationItem[];
  onMarkAllRead: () => void;
  onMarkOneRead: (id: string) => void;
}

export default function ProfileNotificationsTab({
  notifications,
  onMarkAllRead,
  onMarkOneRead,
}: ProfileNotificationsTabProps) {
  const unreadCount = notifications.filter((n) => n.unread).length;

  return (
    <section className="benefit-panel-enter bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div>
          <h2 className="text-base font-bold text-slate-900">Notifications</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Membership alerts, payment reminders, and event approval updates.
          </p>
        </div>

        {unreadCount > 0 && (
          <button
            type="button"
            onClick={onMarkAllRead}
            className="text-xs font-semibold text-[#007a6e] hover:underline cursor-pointer"
          >
            Mark all as read ({unreadCount})
          </button>
        )}
      </div>

      {notifications.length === 0 ? (
        <div className="py-10 text-center text-xs text-slate-500">
          You are all caught up — no notifications right now.
        </div>
      ) : (
        <div className="mt-3 divide-y divide-slate-100">
          {notifications.map((notif) => (
            <div
              key={notif.id}
              className={`py-4 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 transition-colors ${
                notif.unread
                  ? "bg-[#f0f8f7]/50 -mx-3 px-3 rounded-xl"
                  : ""
              }`}
            >
              <div className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className={`mt-1.5 w-2 h-2 rounded-full shrink-0 ${
                    notif.unread ? "bg-[#007a6e]" : "bg-slate-200"
                  }`}
                />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#007a6e]">
                      {notif.category}
                    </span>
                    <span className="text-[11px] text-slate-400">
                      · {notif.timestamp}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 mt-0.5">
                    {notif.title}
                  </h3>
                  <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                    {notif.description}
                  </p>
                </div>
              </div>

              {notif.unread && (
                <button
                  type="button"
                  onClick={() => onMarkOneRead(notif.id)}
                  className="text-xs font-semibold text-[#007a6e] hover:underline shrink-0 self-start cursor-pointer"
                >
                  Mark read
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
