    "use client";

    import React, { useState, useMemo, useSyncExternalStore } from "react";
    import Link from "next/link";
    import {
    Bell,
    CalendarPlus,
    UserPlus,
    AlertTriangle,
    CheckCheck,
    Check,
    Trash2,
    ArrowUpRight,
    Clock,
    } from "lucide-react";
    import notificationsJson from "../data/notificationsData.json";
    import "../overview.css";
    import "../applications/applications.css";
    import "./notifications.css";

    type NotificationCategory =
    | "event_request"
    | "member_registration"
    | "member_expiry"
    | "system";

    interface AdminNotification {
    id: string;
    category: NotificationCategory;
    title: string;
    description: string;
    timestamp: string;
    isRead: boolean;
    actionLabel: string;
    actionHref: string;
    badgeText: string;
    }

    const NOTIFICATIONS_STORAGE_KEY = "see_admin_notifications_v1";
    const REQUESTS_STORAGE_KEY = "see_user_event_requests_v1";

    const FILTER_TABS = [
    { id: "all", label: "All Updates" },
    { id: "unread", label: "Unread" },
    { id: "event_request", label: "Event Requests" },
    { id: "member_registration", label: "New Registrations" },
    { id: "member_expiry", label: "Expiring & Expired" },
    ] as const;

    const SERVER_DEFAULT_NOTIFICATIONS: AdminNotification[] =
    notificationsJson as AdminNotification[];

    let cachedCacheKey: string | null = null;
    let cachedSnapshot: AdminNotification[] = SERVER_DEFAULT_NOTIFICATIONS;

    function subscribeToStorage(callback: () => void) {
    if (typeof window === "undefined") return () => {};
    const handleStorage = (e: StorageEvent) => {
        if (
        e.key === NOTIFICATIONS_STORAGE_KEY ||
        e.key === REQUESTS_STORAGE_KEY ||
        e.key === null
        ) {
        cachedCacheKey = null;
        callback();
        }
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
    }

    function getPendingEventRequestNotifications(): AdminNotification[] {
    try {
        const savedRequests = window.localStorage.getItem(REQUESTS_STORAGE_KEY);
        if (!savedRequests) return [];

        const parsed = JSON.parse(savedRequests);
        if (!Array.isArray(parsed)) return [];

        return parsed
        .filter((req) => req.status === "Pending")
        .map((req) => ({
            id: `notif-req-${req.id}`,
            category: "event_request" as const,
            title: `New Event Promotion Request: ${req.title}`,
            description: `${req.submittedBy} (${req.memberId}) requested to publish an event in ${req.region} scheduled for ${req.date}.`,
            timestamp: req.submittedAt || "Just now",
            isRead: false,
            actionLabel: "Review Request",
            actionHref: "/admin/events",
            badgeText: "Event Request",
        }));
    } catch {
        return [];
    }
    }

    function getClientSnapshot(): AdminNotification[] {
    if (typeof window === "undefined") {
        return SERVER_DEFAULT_NOTIFICATIONS;
    }

    let rawSaved: string | null = null;
    let rawRequests: string | null = null;

    try {
        rawSaved = window.localStorage.getItem(NOTIFICATIONS_STORAGE_KEY);
        rawRequests = window.localStorage.getItem(REQUESTS_STORAGE_KEY);
    } catch {
        return SERVER_DEFAULT_NOTIFICATIONS;
    }

    const nextKey = `${rawSaved ?? "__NULL__"}::${rawRequests ?? "__NULL__"}`;
    if (cachedCacheKey === nextKey) {
        return cachedSnapshot;
    }

    const requestNotifs = getPendingEventRequestNotifications();

    if (rawSaved !== null) {
        try {
        const parsed: AdminNotification[] = JSON.parse(rawSaved);
        if (Array.isArray(parsed)) {
            const existingIds = new Set(parsed.map((n) => n.id));
            const newPendingRequests = requestNotifs.filter(
            (n) => !existingIds.has(n.id)
            );
            cachedCacheKey = nextKey;
            cachedSnapshot = [...newPendingRequests, ...parsed];
            return cachedSnapshot;
        }
        } catch {
        // Fall through to JSON defaults
        }
    }

    const seen = new Set<string>();
    const merged = [...requestNotifs, ...SERVER_DEFAULT_NOTIFICATIONS].filter(
        (item) => {
        if (seen.has(item.id)) return false;
        seen.add(item.id);
        return true;
        }
    );

    cachedCacheKey = nextKey;
    cachedSnapshot = merged;
    return cachedSnapshot;
    }

    function getServerSnapshot(): AdminNotification[] {
    return SERVER_DEFAULT_NOTIFICATIONS;
    }

    function writeNotificationsToStorage(next: AdminNotification[]) {
    if (typeof window === "undefined") return;
    try {
        window.localStorage.setItem(
        NOTIFICATIONS_STORAGE_KEY,
        JSON.stringify(next)
        );
        cachedCacheKey = null;
        window.dispatchEvent(
        new StorageEvent("storage", { key: NOTIFICATIONS_STORAGE_KEY })
        );
    } catch {
        // Ignore storage quota errors
    }
    }

    export default function NotificationsPage() {
    const notifications = useSyncExternalStore(
        subscribeToStorage,
        getClientSnapshot,
        getServerSnapshot
    );
    const [activeTab, setActiveTab] = useState<string>("all");

    const filteredNotifications = useMemo(() => {
        if (activeTab === "all") return notifications;
        if (activeTab === "unread") {
        return notifications.filter((n) => !n.isRead);
        }
        return notifications.filter((n) => n.category === activeTab);
    }, [notifications, activeTab]);

    const unreadCount = useMemo(
        () => notifications.filter((n) => !n.isRead).length,
        [notifications]
    );

    const eventRequestsCount = useMemo(
        () => notifications.filter((n) => n.category === "event_request").length,
        [notifications]
    );

    const newRegistrationsCount = useMemo(
        () =>
        notifications.filter((n) => n.category === "member_registration").length,
        [notifications]
    );

    const expiryAlertsCount = useMemo(
        () => notifications.filter((n) => n.category === "member_expiry").length,
        [notifications]
    );

    const handleToggleRead = (id: string) => {
        const next = notifications.map((n) =>
        n.id === id ? { ...n, isRead: !n.isRead } : n
        );
        writeNotificationsToStorage(next);
    };

    const handleMarkAllRead = () => {
        const next = notifications.map((n) => ({ ...n, isRead: true }));
        writeNotificationsToStorage(next);
    };

    const handleDeleteNotification = (id: string) => {
        const next = notifications.filter((n) => n.id !== id);
        writeNotificationsToStorage(next);
    };

    const renderCategoryIcon = (category: NotificationCategory) => {
        switch (category) {
        case "event_request":
            return <CalendarPlus size={18} />;
        case "member_registration":
            return <UserPlus size={18} />;
        case "member_expiry":
            return <AlertTriangle size={18} />;
        default:
            return <Bell size={18} />;
        }
    };

    return (
        <div>
        <div className="dashboard-main-content">
            <header className="topbar">
            <div className="breadcrumb">
                <Link href="/admin">SEE Registry</Link>
                <span>/</span>
                <span className="breadcrumb-current">Notifications</span>
            </div>

            <span className="date-display" suppressHydrationWarning>
                <Bell size={15} /> {unreadCount} unread alerts
            </span>
            </header>

            <section className="hero-header">
            <div>
                <p className="cycle-eyebrow">ACTIVITY &amp; COMPLIANCE ALERTS</p>
                <h1 className="hero-title">Notifications Center</h1>
                <p className="hero-subtitle">
                Track incoming user event requests, new member registrations, and
                membership renewal or expiration alerts.
                </p>
            </div>
            </section>

            <section className="notif-summary-strip">
            <div className="notif-summary-card">
                <span className="notif-summary-label">Unread Alerts</span>
                <span
                className="notif-summary-value tabular-nums"
                style={{ color: "#065f46" }}
                suppressHydrationWarning
                >
                {unreadCount}
                </span>
            </div>
            <div className="notif-summary-card">
                <span className="notif-summary-label">Event Requests</span>
                <span
                className="notif-summary-value tabular-nums"
                suppressHydrationWarning
                >
                {eventRequestsCount}
                </span>
            </div>
            <div className="notif-summary-card">
                <span className="notif-summary-label">New Registrations</span>
                <span
                className="notif-summary-value tabular-nums"
                suppressHydrationWarning
                >
                {newRegistrationsCount}
                </span>
            </div>
            <div className="notif-summary-card">
                <span className="notif-summary-label">Expiring / Expired</span>
                <span
                className="notif-summary-value tabular-nums"
                style={{ color: "#b45309" }}
                suppressHydrationWarning
                >
                {expiryAlertsCount}
                </span>
            </div>
            </section>

            <div className="notif-toolbar">
            <div className="filter-tabs">
                {FILTER_TABS.map((tab) => (
                <button
                    key={tab.id}
                    type="button"
                    className={`filter-tab-btn ${
                    activeTab === tab.id ? "active" : ""
                    }`}
                    onClick={() => setActiveTab(tab.id)}
                >
                    {tab.label}
                </button>
                ))}
            </div>

            {unreadCount > 0 && (
                <button
                type="button"
                className="mark-all-read-btn"
                onClick={handleMarkAllRead}
                >
                <CheckCheck size={15} /> Mark all as read
                </button>
            )}
            </div>

            <section className="panel-card">
            <div className="panel-header">
                <div>
                <h2 className="panel-title">Recent System &amp; Member Updates</h2>
                <p className="panel-subtitle">
                    Click an action button to jump directly to the corresponding
                    review queue
                </p>
                </div>
            </div>

            {filteredNotifications.length === 0 ? (
                <div className="notif-empty-state">
                <Bell size={28} color="#94a3b8" />
                <p>No notifications in this category right now.</p>
                </div>
            ) : (
                <div className="notif-feed-list">
                {filteredNotifications.map((item) => (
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
                        <span className="notif-time tabular-nums">
                            <Clock size={12} /> {item.timestamp}
                        </span>
                        {!item.isRead && <span className="notif-unread-dot" />}
                        </div>

                        <h3 className="notif-title">{item.title}</h3>
                        <p className="notif-desc">{item.description}</p>

                        <div className="notif-actions-bar">
                        <Link
                            href={item.actionHref}
                            className="notif-primary-link"
                            onClick={() => {
                            if (!item.isRead) handleToggleRead(item.id);
                            }}
                        >
                            <span>{item.actionLabel}</span>
                            <ArrowUpRight size={14} />
                        </Link>

                        <button
                            type="button"
                            className="notif-secondary-btn"
                            onClick={() => handleToggleRead(item.id)}
                        >
                            <Check size={14} />
                            <span>
                            {item.isRead ? "Mark unread" : "Mark as read"}
                            </span>
                        </button>

                        <button
                            type="button"
                            className="notif-delete-btn"
                            onClick={() => handleDeleteNotification(item.id)}
                            title="Dismiss notification"
                            aria-label="Dismiss notification"
                        >
                            <Trash2 size={14} />
                        </button>
                        </div>
                    </div>
                    </article>
                ))}
                </div>
            )}
            </section>
        </div>
        </div>
    );
    }