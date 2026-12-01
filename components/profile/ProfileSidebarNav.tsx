"use client";

import type { ProfileTabId } from "@/types/profile";

interface NavItem {
  id: ProfileTabId;
  label: string;
  iconPath: string;
}

const PROFILE_NAV_ITEMS: NavItem[] = [
  {
    id: "overview",
    label: "Overview",
    iconPath:
      "M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25",
  },
  {
    id: "membership",
    label: "Membership & Certificate",
    iconPath:
      "M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z",
  },
  {
    id: "payments",
    label: "Payments & History",
    iconPath:
      "M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z",
  },
  {
    id: "events",
    label: "Events & Requests",
    iconPath:
      "M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5",
  },
  {
    id: "profile",
    label: "Profile & Documents",
    iconPath:
      "M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z",
  },
  {
    id: "notifications",
    label: "Notifications",
    iconPath:
      "M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0",
  },
];

interface ProfileSidebarNavProps {
  activeTab: ProfileTabId;
  unreadCount: number;
  onSelectTab: (tab: ProfileTabId) => void;
}

export default function ProfileSidebarNav({
  activeTab,
  unreadCount,
  onSelectTab,
}: ProfileSidebarNavProps) {
  return (
    <aside className="lg:col-span-3 lg:sticky lg:top-28">
      {/* Mobile / Tablet horizontal scrollable pill tabs */}
      <nav
        aria-label="Profile sections"
        className="flex lg:hidden items-center gap-2 overflow-x-auto pb-2 -mx-1 px-1"
      >
        {PROFILE_NAV_ITEMS.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              aria-current={isActive ? "page" : undefined}
              className={`whitespace-nowrap inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007a6e] ${
                isActive
                  ? "bg-[#f0f8f7] border-[#007a6e] text-[#007a6e]"
                  : "bg-white border-slate-200 text-slate-600 hover:text-slate-900"
              }`}
            >
              <svg
                className="w-4 h-4 shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.8"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d={item.iconPath} />
              </svg>
              <span>{item.label}</span>
              {item.id === "notifications" && unreadCount > 0 && (
                <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-[#007a6e] text-white tabular-nums">
                  {unreadCount}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Desktop vertical sticky navigation rail */}
      <nav
        aria-label="Profile sections"
        className="hidden lg:flex flex-col bg-white rounded-2xl border border-slate-200/80 p-2.5 space-y-1 shadow-xs"
      >
        {PROFILE_NAV_ITEMS.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              aria-current={isActive ? "page" : undefined}
              className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border-l-4 text-left text-sm transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007a6e] ${
                isActive
                  ? "border-[#007a6e] bg-[#f0f8f7] text-[#007a6e] font-bold"
                  : "border-transparent text-slate-600 hover:bg-slate-50 hover:text-slate-900 font-medium"
              }`}
            >
              <svg
                className="w-4 h-4 shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.8"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d={item.iconPath} />
              </svg>
              <span className="truncate">{item.label}</span>
              {item.id === "notifications" && unreadCount > 0 && (
                <span className="ml-auto px-2 py-0.5 rounded-full text-[11px] font-bold bg-[#007a6e] text-white tabular-nums">
                  {unreadCount}
                </span>
              )}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
