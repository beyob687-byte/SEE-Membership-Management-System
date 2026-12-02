    "use client";

    import React, { useState, useMemo, useEffect } from "react";
    import Link from "next/link";
    import {
    Globe,
    EyeOff,
    Users,
    MapPin,
    Clock,
    X,
    Download,
    Plus,
    Inbox,
    Check,
    Trash2,
    } from "lucide-react";
    import eventsJson from "../data/eventsData.json";
    import "../overview.css";
    import "../applications/applications.css";
    import "../members/members.css";
    import "./events.css";

    type RegistrantRecord = (typeof eventsJson)[number]["registrants"][number];
    type EventRecord = (typeof eventsJson)[number];

    interface EventRequestRecord {
    id: string;
    title: string;
    category: string;
    date: string;
    time: string;
    location: string;
    region: string;
    capacity: number;
    description: string;
    submittedBy: string;
    memberId: string;
    submittedAt: string;
    status: "Pending" | "Approved" | "Rejected";
    }

    const STORAGE_KEY = "see_registry_events_v1";
    const REQUESTS_STORAGE_KEY = "see_user_event_requests_v1";
    const EVENT_TABS = ["All", "Published", "Past", "Draft", "Closed"] as const;

    const SEED_REQUESTS: EventRequestRecord[] = [
    {
        id: "REQ-2026-001",
        title: "Youth Agri-Enterprise Pitch & Mentorship Meetup",
        category: "Market & Networking",
        date: "2026-12-18",
        time: "14:00 – 17:00 EAT",
        location: "Addis Ababa — Bole Hub",
        region: "Addis Ababa",
        capacity: 60,
        description:
        "Member-led networking and pitch session for early-stage social enterprises working in sustainable agriculture.",
        submittedBy: "Selamawit Bekele",
        memberId: "MEM-1042",
        submittedAt: "2026-11-29",
        status: "Pending",
    },
    {
        id: "REQ-2026-002",
        title: "Hawassa Social Impact & Green Packaging Workshop",
        category: "Compliance & Training",
        date: "2026-12-22",
        time: "09:30 – 12:30 EAT",
        location: "Hawassa — South Star Hall",
        region: "Sidama (Hawassa)",
        capacity: 45,
        description:
        "Practical session on eco-friendly packaging standards and local supplier partnerships.",
        submittedBy: "Dawit Tadesse",
        memberId: "MEM-1089",
        submittedAt: "2026-11-30",
        status: "Pending",
    },
    ];

    export default function EventsManagementPage() {
    const [events, setEvents] = useState<EventRecord[]>(() => {
        if (typeof window === "undefined") return eventsJson;
        try {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (saved) {
            const parsed = JSON.parse(saved);
            if (Array.isArray(parsed) && parsed.length > 0) {
            return parsed;
            }
        }
        } catch {}
        return eventsJson;
    });

    const [eventRequests, setEventRequests] = useState<EventRequestRecord[]>(
        () => {
        if (typeof window === "undefined") return SEED_REQUESTS;
        try {
            const saved = window.localStorage.getItem(REQUESTS_STORAGE_KEY);
            if (saved) {
            const parsed = JSON.parse(saved);
            if (Array.isArray(parsed)) {
                return parsed;
            }
            }
        } catch {}
        return SEED_REQUESTS;
        }
    );

    const [statusFilter, setStatusFilter] = useState<string>("All");
    const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
    const [isRequestsOpen, setIsRequestsOpen] = useState<boolean>(false);

    useEffect(() => {
        try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
        } catch {}
    }, [events]);

    useEffect(() => {
        try {
        window.localStorage.setItem(
            REQUESTS_STORAGE_KEY,
            JSON.stringify(eventRequests)
        );
        } catch {}
    }, [eventRequests]);

    const selectedEvent = useMemo(
        () => events.find((ev) => ev.id === selectedEventId) ?? null,
        [events, selectedEventId]
    );

    const filteredEvents = useMemo(() => {
        if (statusFilter === "All") return events;
        return events.filter((ev) => ev.status === statusFilter);
    }, [events, statusFilter]);

    const pendingRequestsCount = useMemo(
        () => eventRequests.filter((req) => req.status === "Pending").length,
        [eventRequests]
    );

    const handleToggleUserSitePost = (eventId: string) => {
        setEvents((prev) =>
        prev.map((ev) => {
            if (ev.id !== eventId) return ev;
            const nextPosted = !ev.postedToUserSite;
            const nextStatus =
            nextPosted && ev.status === "Draft" ? "Published" : ev.status;
            return {
            ...ev,
            postedToUserSite: nextPosted,
            status: nextStatus,
            };
        })
        );
    };

    const handleStatusChange = (eventId: string, nextStatus: string) => {
        setEvents((prev) =>
        prev.map((ev) =>
            ev.id === eventId
            ? {
                ...ev,
                status: nextStatus,
                postedToUserSite:
                    nextStatus === "Draft" ? false : ev.postedToUserSite,
                }
            : ev
        )
        );
    };

    const handleCycleAttendance = (eventId: string, registrantId: string) => {
        const order = ["Pending Check-in", "Confirmed", "Attended"];
        setEvents((prev) =>
        prev.map((ev) => {
            if (ev.id !== eventId) return ev;
            return {
            ...ev,
            registrants: ev.registrants.map((reg: RegistrantRecord) => {
                if (reg.id !== registrantId) return reg;
                const currentIdx = order.indexOf(reg.attendanceStatus);
                const nextStatus = order[(currentIdx + 1) % order.length];
                return { ...reg, attendanceStatus: nextStatus };
            }),
            };
        })
        );
    };

    const handleApproveRequest = (reqItem: EventRequestRecord) => {
        const nextNum = 100 + events.length + 1;
        const promotedEvent: EventRecord = {
        id: `EVT-2026-${nextNum}`,
        title: reqItem.title,
        category: reqItem.category,
        date: reqItem.date,
        time: reqItem.time,
        location: reqItem.location,
        region: reqItem.region,
        capacity: reqItem.capacity,
        status: "Published",
        postedToUserSite: true,
        description: reqItem.description,
        registrants: [],
        };

        setEvents((prev) => [promotedEvent, ...prev]);
        setEventRequests((prev) =>
        prev.map((r) => (r.id === reqItem.id ? { ...r, status: "Approved" } : r))
        );
    };

    const handleRejectRequest = (requestId: string) => {
        setEventRequests((prev) =>
        prev.map((r) => (r.id === requestId ? { ...r, status: "Rejected" } : r))
        );
    };

    const handleExportRegistrantsCsv = (ev: EventRecord) => {
        const headers = [
        "Registration ID",
        "Enterprise",
        "Member ID",
        "Attendee Name",
        "Role",
        "Email",
        "Phone",
        "Registered At",
        "Status",
        ];
        const rows = ev.registrants.map((r) => [
        r.id,
        `"${r.enterpriseName.replace(/"/g, '""')}"`,
        r.memberId,
        `"${r.attendeeName}"`,
        `"${r.role}"`,
        r.email,
        `"${r.phone}"`,
        `"${r.registeredAt}"`,
        r.attendanceStatus,
        ]);
        const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
        const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `${ev.id}_Registrants.csv`;
        link.click();
        URL.revokeObjectURL(url);
    };

    const getEventStatusClass = (status: string) => {
        switch (status.toLowerCase()) {
        case "published":
            return "event-published";
        case "past":
            return "event-past";
        case "closed":
            return "event-closed";
        default:
            return "event-draft";
        }
    };

    const liveOnSiteCount = events.filter((e) => e.postedToUserSite).length;
    const pastEventsCount = events.filter((e) => e.status === "Past").length;
    const totalRegistrations = events.reduce(
        (sum, e) => sum + e.registrants.length,
        0
    );

    return (
        <div>
        <div className="dashboard-main-content">
            <header className="topbar">
            <div className="breadcrumb">
                <Link href="/admin">SEE Registry</Link>
                <span>/</span>
                <span className="breadcrumb-current">Events</span>
            </div>

            <span className="date-display">
                <Globe size={15} /> {liveOnSiteCount} live on user site
            </span>
            </header>

            <section className="hero-header">
            <div>
                <p className="cycle-eyebrow">MEMBER ENGAGEMENT &amp; REGISTRATIONS</p>
                <h1 className="hero-title">Events &amp; Registrations</h1>
                <p className="hero-subtitle">
                Post events to the member portal, review past sessions, and track
                who registered for each event.
                </p>
            </div>
            </section>

            <section className="members-summary-strip">
            <div className="member-mini-stat">
                <span className="member-mini-label">Total Events</span>
                <span className="member-mini-val tabular-nums">{events.length}</span>
            </div>
            <div className="member-mini-stat">
                <span className="member-mini-label">Posted on User Site</span>
                <span
                className="member-mini-val tabular-nums"
                style={{ color: "#065f46" }}
                >
                {liveOnSiteCount}
                </span>
            </div>
            <div className="member-mini-stat">
                <span className="member-mini-label">Past Events</span>
                <span className="member-mini-val tabular-nums">
                {pastEventsCount}
                </span>
            </div>
            <div className="member-mini-stat">
                <span className="member-mini-label">Total Registered</span>
                <span
                className="member-mini-val tabular-nums"
                style={{ color: "#065f46" }}
                >
                {totalRegistrations}
                </span>
            </div>
            </section>

            <div
            className="apps-filter-bar"
            style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
                flexWrap: "wrap",
            }}
            >
            <div className="filter-tabs">
                {EVENT_TABS.map((tab) => (
                <button
                    key={tab}
                    type="button"
                    className={`filter-tab-btn ${
                    statusFilter === tab ? "active" : ""
                    }`}
                    onClick={() => setStatusFilter(tab)}
                >
                    {tab === "Past" ? "Past Events" : tab}
                </button>
                ))}
            </div>

            <div
                style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginLeft: "auto",
                }}
            >
                <button
                type="button"
                className="requested-events-btn"
                onClick={() => setIsRequestsOpen(true)}
                >
                <Inbox size={15} />
                <span>Requested Events</span>
                <span className="requested-badge tabular-nums">
                    {pendingRequestsCount}
                </span>
                </button>

                <Link href="/admin/events/create" className="post-event-btn">
                <Plus size={16} /> Create Event
                </Link>
            </div>
            </div>

            <section className="panel-card">
            <div className="panel-header">
                <div>
                <h2 className="panel-title">
                    {statusFilter === "Past"
                    ? "Past Events Archive"
                    : "Scheduled & Past Events"}
                </h2>
                <p className="panel-subtitle">
                    Click &ldquo;Registrants &amp; Status&rdquo; to see everyone
                    who registered
                </p>
                </div>
            </div>

            <div className="table-scroll">
                <table className="apps-table">
                <thead>
                    <tr>
                    <th>Event</th>
                    <th>Date &amp; Venue</th>
                    <th>User Site</th>
                    <th>Registered</th>
                    <th>Status</th>
                    <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredEvents.map((ev) => (
                    <tr key={ev.id}>
                        <td>
                        <div className="enterprise-name">{ev.title}</div>
                        <div className="enterprise-sub tabular-nums">
                            {ev.id} · {ev.category}
                        </div>
                        </td>
                        <td>
                        <div style={{ fontSize: 13, fontWeight: 500 }}>
                            {ev.date}
                        </div>
                        <div className="enterprise-sub">{ev.location}</div>
                        </td>
                        <td>
                        <button
                            type="button"
                            className={`live-site-tag ${
                            ev.postedToUserSite ? "" : "offline"
                            }`}
                            style={{ border: "none", cursor: "pointer" }}
                            onClick={() => handleToggleUserSitePost(ev.id)}
                            title="Toggle user-side website visibility"
                        >
                            {ev.postedToUserSite ? (
                            <>
                                <Globe size={12} /> Posted
                            </>
                            ) : (
                            <>
                                <EyeOff size={12} /> Hidden
                            </>
                            )}
                        </button>
                        </td>
                        <td className="tabular-nums" style={{ fontSize: 13 }}>
                        <strong>{ev.registrants.length}</strong> / {ev.capacity}
                        </td>
                        <td>
                        <span
                            className={`status-pill ${getEventStatusClass(
                            ev.status
                            )}`}
                        >
                            {ev.status}
                        </span>
                        </td>
                        <td>
                        <button
                            type="button"
                            className="review-btn"
                            onClick={() => setSelectedEventId(ev.id)}
                        >
                            Registrants &amp; Status
                        </button>
                        </td>
                    </tr>
                    ))}

                    {filteredEvents.length === 0 && (
                    <tr>
                        <td
                        colSpan={6}
                        style={{
                            textAlign: "center",
                            padding: "32px",
                            color: "#94a3b8",
                        }}
                        >
                        No events found for this status filter.
                        </td>
                    </tr>
                    )}
                </tbody>
                </table>
            </div>
            </section>
        </div>

        {isRequestsOpen && (
            <div
            className="drawer-backdrop"
            onClick={() => setIsRequestsOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="User requested events"
            >
            <div
                className="review-drawer"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="drawer-top-bar">
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <Inbox size={18} color="#065f46" />
                    <strong style={{ fontSize: 15 }}>
                    Requested Events ({pendingRequestsCount} Pending)
                    </strong>
                </div>

                <button
                    type="button"
                    className="close-drawer-btn"
                    onClick={() => setIsRequestsOpen(false)}
                    aria-label="Close requested events drawer"
                >
                    <X size={17} />
                </button>
                </div>

                <div className="dossier-section">
                <p className="panel-subtitle" style={{ marginBottom: 14 }}>
                    Approve a user-submitted event to publish it directly to the
                    user-facing website.
                </p>

                {eventRequests.length === 0 ? (
                    <div className="mission-box" style={{ textAlign: "center" }}>
                    No event requests submitted by users yet.
                    </div>
                ) : (
                    <div className="registrant-card-list">
                    {eventRequests.map((req) => (
                        <div key={req.id} className="registrant-item">
                        <div style={{ flex: 1 }}>
                            <div style={{ fontWeight: 700, fontSize: 14 }}>
                            {req.title}
                            </div>
                            <div className="registrant-meta" style={{ marginTop: 4 }}>
                            Submitted by <strong>{req.submittedBy}</strong> (
                            {req.memberId}) on {req.submittedAt}
                            <br />
                            {req.date} · {req.time} · {req.location} ({req.region})
                            <br />
                            Category: {req.category} · Capacity: {req.capacity}{" "}
                            seats · Status: <strong>{req.status}</strong>
                            </div>
                            <div
                            className="mission-box"
                            style={{ marginTop: 8, fontSize: 12.5 }}
                            >
                            {req.description}
                            </div>

                            {req.status === "Pending" && (
                            <div className="request-actions-row">
                                <button
                                type="button"
                                className="post-event-btn"
                                style={{ padding: "7px 14px", fontSize: 12.5 }}
                                onClick={() => handleApproveRequest(req)}
                                >
                                <Check size={14} /> Approve &amp; Post to User
                                Site
                                </button>
                                <button
                                type="button"
                                className="suspend-toggle-btn"
                                style={{ padding: "7px 12px", fontSize: 12.5 }}
                                onClick={() => handleRejectRequest(req.id)}
                                >
                                <Trash2 size={14} /> Reject
                                </button>
                            </div>
                            )}
                        </div>
                        </div>
                    ))}
                    </div>
                )}
                </div>
            </div>
            </div>
        )}

        {selectedEvent && (
            <div
            className="drawer-backdrop"
            onClick={() => setSelectedEventId(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`Event status for ${selectedEvent.title}`}
            >
            <div
                className="review-drawer"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="drawer-top-bar">
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <Users size={18} color="#065f46" />
                    <strong style={{ fontSize: 15 }}>
                    Event Status &amp; Registrants
                    </strong>
                </div>

                <div className="drawer-actions">
                    {selectedEvent.registrants.length > 0 && (
                    <button
                        type="button"
                        className="primary-print-btn"
                        onClick={() => handleExportRegistrantsCsv(selectedEvent)}
                    >
                        <Download size={14} /> CSV
                    </button>
                    )}
                    <button
                    type="button"
                    className="close-drawer-btn"
                    onClick={() => setSelectedEventId(null)}
                    aria-label="Close drawer"
                    >
                    <X size={17} />
                    </button>
                </div>
                </div>

                <div className="company-hero-card">
                <div>
                    <h2 style={{ fontSize: 18, fontWeight: 700 }}>
                    {selectedEvent.title}
                    </h2>
                    <p
                    className="enterprise-sub tabular-nums"
                    style={{ marginTop: 4 }}
                    >
                    {selectedEvent.id} · {selectedEvent.category} ·{" "}
                    {selectedEvent.region}
                    </p>
                </div>

                <span
                    className={`status-pill ${getEventStatusClass(
                    selectedEvent.status
                    )}`}
                >
                    {selectedEvent.status}
                </span>
                </div>

                <div className="dossier-section">
                <div className="dossier-section-title">Schedule &amp; Venue</div>
                <div className="info-grid-2">
                    <div className="info-field">
                    <div className="info-label">Date &amp; Time</div>
                    <div className="info-val tabular-nums">
                        <Clock
                        size={13}
                        style={{ verticalAlign: "middle", marginRight: 4 }}
                        />
                        {selectedEvent.date} ({selectedEvent.time})
                    </div>
                    </div>
                    <div className="info-field">
                    <div className="info-label">Registration Capacity</div>
                    <div className="info-val tabular-nums">
                        {selectedEvent.registrants.length} of{" "}
                        {selectedEvent.capacity} registered
                    </div>
                    </div>
                    <div className="info-field" style={{ gridColumn: "1 / -1" }}>
                    <div className="info-label">Location</div>
                    <div className="info-val">
                        <MapPin
                        size={13}
                        style={{ verticalAlign: "middle", marginRight: 4 }}
                        />
                        {selectedEvent.location}
                    </div>
                    </div>
                </div>
                <div className="mission-box" style={{ marginTop: 10 }}>
                    {selectedEvent.description}
                </div>
                </div>

                <div className="dossier-section">
                <div className="dossier-section-title">
                    Event Status &amp; User Website Visibility
                </div>
                <div className="info-grid-2">
                    <div className="info-field">
                    <div className="info-label">Lifecycle Status</div>
                    <select
                        className="event-select"
                        style={{ marginTop: 4 }}
                        value={selectedEvent.status}
                        onChange={(e) =>
                        handleStatusChange(selectedEvent.id, e.target.value)
                        }
                    >
                        <option value="Published">Published</option>
                        <option value="Draft">Draft</option>
                        <option value="Closed">Closed</option>
                        <option value="Past">Past Event</option>
                    </select>
                    </div>

                    <div className="info-field">
                    <div className="info-label">User-Facing Website</div>
                    <button
                        type="button"
                        className="suspend-toggle-btn"
                        style={{
                        marginTop: 4,
                        width: "100%",
                        justifyContent: "center",
                        }}
                        onClick={() => handleToggleUserSitePost(selectedEvent.id)}
                    >
                        {selectedEvent.postedToUserSite
                        ? "Posted on User Site (Click to Hide)"
                        : "Not Posted (Click to Post)"}
                    </button>
                    </div>
                </div>
                </div>

                <div className="dossier-section">
                <div className="dossier-section-title">
                    Registered Participants ({selectedEvent.registrants.length})
                </div>

                {selectedEvent.registrants.length === 0 ? (
                    <div className="mission-box" style={{ textAlign: "center" }}>
                    No members or guests have registered for this event yet.
                    </div>
                ) : (
                    <div className="registrant-card-list">
                    {selectedEvent.registrants.map((reg) => (
                        <div key={reg.id} className="registrant-item">
                        <div>
                            <div style={{ fontWeight: 600, fontSize: 13.5 }}>
                            {reg.attendeeName}{" "}
                            <span
                                style={{
                                fontWeight: 400,
                                color: "#475569",
                                fontSize: 12.5,
                                }}
                            >
                                · {reg.role}
                            </span>
                            </div>
                            <div className="registrant-meta">
                            <strong>{reg.enterpriseName}</strong> ({reg.memberId})
                            <br />
                            {reg.email} · {reg.phone}
                            <br />
                            Registered: {reg.registeredAt} ·{" "}
                            <strong>{reg.attendanceStatus}</strong>
                            </div>
                        </div>

                        <button
                            type="button"
                            className="checkin-mini-btn"
                            onClick={() =>
                            handleCycleAttendance(selectedEvent.id, reg.id)
                            }
                            title="Update registration / attendance status"
                        >
                            Update Status
                        </button>
                        </div>
                    ))}
                    </div>
                )}
                </div>
            </div>
            </div>
        )}
        </div>
    );
    }