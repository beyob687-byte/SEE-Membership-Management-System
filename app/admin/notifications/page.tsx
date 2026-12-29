"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Bell,
  UserPlus,
  AlertTriangle,
  CheckCheck,
  Check,
  ArrowUpRight,
  Clock,
  Wallet,
  RefreshCw,
} from "lucide-react";
import { useAuth } from "@/components/AuthProvider";
import { ApiError } from "@/lib/api";
import { fetchAdminApplications, fetchAdminEvents } from "@/lib/admin-api";
import { ROUTES } from "@/lib/routes";
import type { EventItem } from "@/types/event";
import type { BackendApplication } from "@/types/profile";
import {
  buildAdminNotifications,
  type AdminNotificationItem,
} from "../lib/admin-mappers";
import "../overview.css";
import "../applications/applications.css";
import "./notifications.css";

const READ_STORAGE_KEY = "see_admin_read_notifications_v1";

const FILTER_TABS = [
  { id: "all", label: "All Updates" },
  { id: "unread", label: "Unread" },
  { id: "member_registration", label: "Pending Applications" },
  { id: "payment_pending", label: "Pending Payments" },
  { id: "member_expiry", label: "Expiring & Expired" },
] as const;

export default function AdminNotificationsPage() {
  const router = useRouter();
  const { logout } = useAuth();

  const [applications, setApplications] = useState<BackendApplication[]>([]);
  const [events, setEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const [readIds, setReadIds] = useState<Set<string>>(() => {
    if (typeof window === "undefined") return new Set();
    try {
      const raw = window.localStorage.getItem(READ_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return new Set(parsed.map(String));
      }
    } catch {
      // Ignore storage errors
    }
    return new Set();
  });

  const loadNotifications = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [appsRes, eventsRes] = await Promise.all([
        fetchAdminApplications(),
        fetchAdminEvents().catch(() => [] as EventItem[]),
      ]);
      setApplications(Array.isArray(appsRes) ? appsRes : []);
      setEvents(Array.isArray(eventsRes) ? eventsRes : []);
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        logout();
        router.replace(ROUTES.LOGIN);
        return;
      }
      setError(
        err instanceof ApiError
          ? err.message
          : "Could not load registry alerts."
      );
    } finally {
      setLoading(false);
    }
  }, [logout, router]);

  useEffect(() => {
    let active = true;
    Promise.all([
      fetchAdminApplications(),
      fetchAdminEvents().catch(() => [] as EventItem[]),
    ])
      .then(([appsRes, eventsRes]) => {
        if (!active) return;
        setApplications(Array.isArray(appsRes) ? appsRes : []);
        setEvents(Array.isArray(eventsRes) ? eventsRes : []);
      })
      .catch((err) => {
        if (!active) return;
        if (err instanceof ApiError && err.status === 401) {
          logout();
          router.replace(ROUTES.LOGIN);
          return;
        }
        setError(
          err instanceof ApiError
            ? err.message
            : "Could not load registry alerts."
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [logout, router]);

  const persistReadIds = (next: Set<string>) => {
    setReadIds(next);
    try {
      window.localStorage.setItem(
        READ_STORAGE_KEY,
        JSON.stringify(Array.from(next))
      );
    } catch {
      // Ignore storage errors
    }
  };

  const notifications: AdminNotificationItem[] = useMemo(
    () => buildAdminNotifications(applications, events, readIds),
    [applications, events, readIds]
  );

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const filteredNotifications = useMemo(() => {
    if (activeFilter === "all") return notifications;
    if (activeFilter === "unread")
      return notifications.filter((n) => !n.isRead);
    return notifications.filter((n) => n.category === activeFilter);
  }, [notifications, activeFilter]);

  const markAsRead = (id: string) => {
    const next = new Set(readIds);
    next.add(id);
    persistReadIds(next);
  };

  const markAllAsRead = () => {
    const next = new Set(readIds);
    notifications.forEach((n) => next.add(n.id));
    persistReadIds(next);
  };

  const renderCategoryIcon = (
    category: AdminNotificationItem["category"]
  ) => {
    switch (category) {
      case "member_registration":
        return <UserPlus size={18} />;
      case "payment_pending":
        return <Wallet size={18} />;
      case "member_expiry":
        return <AlertTriangle size={18} />;
      default:
        return <Bell size={18} />;
    }
  };

  return (
    <div className="dashboard-main-content">
      <header className="topbar">
        <div className="breadcrumb">
          <Link href="/admin">SEE Registry</Link>
          <span>/</span>
          <span className="breadcrumb-current">Notifications</span>
        </div>

        <div className="topbar-actions">
          <button
            type="button"
            className="export-btn"
            onClick={() => void loadNotifications()}
            disabled={loading}
          >
            <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
          <button
            type="button"
            className="export-btn"
            onClick={markAllAsRead}
            disabled={unreadCount === 0}
          >
            <CheckCheck size={15} /> Mark All Read
          </button>
        </div>
      </header>

      <section className="hero-header">
        <div>
          <p className="cycle-eyebrow">LIVE ACTION QUEUE</p>
          <h1 className="hero-title">Notifications &amp; Alerts</h1>
          <p className="hero-subtitle">
            Real-time alerts derived from pending applications, awaiting fee
            payments, and expiring member certificates.
          </p>
        </div>

        <div className="hero-right">
          <span className="date-display tabular-nums">
            <Bell size={15} /> {unreadCount} unread
          </span>
        </div>
      </section>

      {error && (
        <div
          className="panel-card"
          style={{
            marginBottom: 16,
            borderColor: "#fecaca",
            background: "#fef2f2",
            color: "#991b1b",
          }}
        >
          {error}
        </div>
      )}

      <div className="apps-filter-bar">
        <div className="filter-tabs">
          {FILTER_TABS.map((tab) => {
            const count =
              tab.id === "all"
                ? notifications.length
                : tab.id === "unread"
                  ? unreadCount
                  : notifications.filter((n) => n.category === tab.id).length;

            return (
              <button
                key={tab.id}
                type="button"
                className={`filter-tab-btn ${
                  activeFilter === tab.id ? "active" : ""
                }`}
                onClick={() => setActiveFilter(tab.id)}
              >
                {tab.label}
                <span className="tab-count tabular-nums">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      <section className="notif-feed-list">
        {loading && (
          <div className="panel-card" style={{ textAlign: "center", padding: 32 }}>
            Loading live notifications...
          </div>
        )}

        {!loading &&
          filteredNotifications.map((item) => (
            <article
              key={item.id}
              className={`notif-card ${item.isRead ? "read" : "unread"}`}
            >
              <div className={`notif-icon-box ${item.category}`}>
                {renderCategoryIcon(item.category)}
              </div>

              <div className="notif-body">
                <div className="notif-top-meta">
                  <span className={`notif-type-badge ${item.category}`}>
                    {item.badgeText}
                  </span>
                  <span className="notif-time">
                    <Clock size={12} /> {item.timestamp}
                  </span>
                </div>

                <h3 className="notif-title">{item.title}</h3>
                <p className="notif-desc">{item.description}</p>

                <div className="notif-actions-bar">
                  <Link
                    href={item.actionHref}
                    className="notif-primary-link"
                    onClick={() => markAsRead(item.id)}
                  >
                    {item.actionLabel} <ArrowUpRight size={14} />
                  </Link>

                  {!item.isRead && (
                    <button
                      type="button"
                      className="notif-secondary-btn"
                      onClick={() => markAsRead(item.id)}
                    >
                      <Check size={14} /> Mark Read
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}

        {!loading && filteredNotifications.length === 0 && (
          <div
            className="panel-card"
            style={{ textAlign: "center", padding: "36px", color: "#94a3b8" }}
          >
            All caught up! No notifications in this category.
          </div>
        )}
      </section>
    </div>
  );
}
