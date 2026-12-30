"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/AuthProvider";
import { ApiError } from "@/lib/api";
import type { AuthUser } from "@/lib/auth";
import {
  deriveMemberNotifications,
  fetchMemberDashboardData,
} from "@/lib/profile";
import { ROUTES } from "@/lib/routes";
import type { MemberDashboardData, ProfileTabId } from "@/types/profile";
import ProfileEventsTab from "./ProfileEventsTab";
import ProfileHeaderCard from "./ProfileHeaderCard";
import ProfileMembershipTab from "./ProfileMembershipTab";
import ProfileNotificationsTab from "./ProfileNotificationsTab";
import ProfileOverviewTab from "./ProfileOverviewTab";
import ProfilePaymentsTab from "./ProfilePaymentsTab";
import ProfileSettingsTab from "./ProfileSettingsTab";
import ProfileSidebarNav from "./ProfileSidebarNav";

export default function ProfileDashboard() {
  const router = useRouter();
  const {
    isAuthenticated,
    isLoading: authLoading,
    logout,
    setUser,
  } = useAuth();

  const [data, setData] = useState<MemberDashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<ProfileTabId>("overview");
  const [readNotificationIds, setReadNotificationIds] = useState<Set<string>>(
    () => new Set()
  );

  const loadDashboard = useCallback(async () => {
    setError(null);
    setLoading(true);
    try {
      const result = await fetchMemberDashboardData();
      setData(result);
      setUser(result.user);
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        logout();
        router.replace(ROUTES.LOGIN);
        return;
      }
      setError(
        err instanceof ApiError
          ? err.message
          : "Could not load your member profile. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, [logout, router, setUser]);

  // Client-side route protection & initial fetch
  useEffect(() => {
    if (authLoading) return;
    if (!isAuthenticated) {
      logout();
      router.replace(ROUTES.LOGIN);
      return;
    }
    void loadDashboard();
  }, [authLoading, isAuthenticated, loadDashboard, logout, router]);

  const notifications = useMemo(() => {
    if (!data) return [];
    return deriveMemberNotifications(data).map((item) => ({
      ...item,
      unread: item.unread && !readNotificationIds.has(item.id),
    }));
  }, [data, readNotificationIds]);

  const unreadCount = notifications.filter((n) => n.unread).length;

  const handleMarkAllRead = () => {
    setReadNotificationIds(new Set(notifications.map((n) => n.id)));
  };

  const handleMarkOneRead = (id: string) => {
    setReadNotificationIds((prev) => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
  };

  const handleUserUpdated = (updatedUser: AuthUser) => {
    setUser(updatedUser);
    setData((prev) => (prev ? { ...prev, user: updatedUser } : prev));
  };

  // Loading Skeleton
  if (authLoading || (loading && !data)) {
    return (
      <div
        role="status"
        aria-label="Loading member profile"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-6"
      >
        <div className="h-28 rounded-2xl border border-slate-200/80 bg-white p-6 skeleton-shimmer" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-3 h-72 rounded-2xl border border-slate-200/80 bg-white skeleton-shimmer" />
          <div className="lg:col-span-9 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="h-32 rounded-2xl border border-slate-200/80 bg-white skeleton-shimmer" />
              <div className="h-32 rounded-2xl border border-slate-200/80 bg-white skeleton-shimmer" />
              <div className="h-32 rounded-2xl border border-slate-200/80 bg-white skeleton-shimmer" />
            </div>
            <div className="h-56 rounded-2xl border border-slate-200/80 bg-white skeleton-shimmer" />
          </div>
        </div>
        <span className="sr-only">Loading your profile dashboard...</span>
      </div>
    );
  }

  // Error State
  if (error && !data) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <div
          role="alert"
          className="rounded-2xl border border-rose-200 bg-white p-8 sm:p-10 shadow-xs space-y-4"
        >
          <h1 className="text-xl font-bold text-slate-900">
            Unable to load your profile
          </h1>
          <p className="text-sm text-slate-600">{error}</p>
          <div className="flex justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => void loadDashboard()}
              className="btn-primary text-sm px-6 py-2.5 rounded-xl cursor-pointer"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!data) {
    return null;
  }

  return (
    <div className="min-h-[75vh] bg-surface">
      <div className="site-container space-y-6 py-8 sm:py-12">
        <ProfileHeaderCard
          data={data}
          onNavigateTab={(tab) => setActiveTab(tab)}
        />

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-7">
          <ProfileSidebarNav
            activeTab={activeTab}
            unreadCount={unreadCount}
            onSelectTab={setActiveTab}
          />

          <div className="min-w-0 lg:col-span-9">
            {activeTab === "overview" && (
              <ProfileOverviewTab
                data={data}
                notifications={notifications}
                onNavigateTab={setActiveTab}
              />
            )}

            {activeTab === "membership" && (
              <ProfileMembershipTab data={data} onRefresh={loadDashboard} />
            )}

            {activeTab === "payments" && <ProfilePaymentsTab data={data} />}

            {activeTab === "events" && <ProfileEventsTab />}

            {activeTab === "profile" && (
              <ProfileSettingsTab
                data={data}
                onUserUpdated={handleUserUpdated}
              />
            )}

            {activeTab === "notifications" && (
              <ProfileNotificationsTab
                notifications={notifications}
                onMarkAllRead={handleMarkAllRead}
                onMarkOneRead={handleMarkOneRead}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
