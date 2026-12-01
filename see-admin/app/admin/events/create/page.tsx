    "use client";

    import React, { useState } from "react";
    import Link from "next/link";
    import { useRouter } from "next/navigation";
    import {
    ArrowLeft,
    CalendarPlus,
    CheckCircle2,
    Plus,
    X,
    } from "lucide-react";
    import eventsJson from "../../data/eventsData.json";
    import "../../overview.css";
    import "../../applications/applications.css";
    import "../events.css";

    type EventRecord = (typeof eventsJson)[number];

    const STORAGE_KEY = "see_registry_events_v1";

    const CATEGORIES = [
    "Market & Networking",
    "Compliance & Training",
    "Investor Forum",
    "Regional Forum",
    ] as const;

    const REGIONS = [
    "Addis Ababa",
    "Oromia (Adama)",
    "Amhara (Bahir Dar)",
    "Sidama (Hawassa)",
    "Tigray & Others",
    ] as const;

    export default function CreateEventPage() {
    const router = useRouter();

    const [title, setTitle] = useState("");
    const [category, setCategory] = useState<string>(CATEGORIES[0]);
    const [date, setDate] = useState("2026-12-28");
    const [time, setTime] = useState("09:30 – 12:30 EAT");
    const [location, setLocation] = useState("");
    const [region, setRegion] = useState<string>(REGIONS[0]);
    const [capacity, setCapacity] = useState<number>(80);
    const [postToUserSite, setPostToUserSite] = useState<boolean>(true);
    const [description, setDescription] = useState("");
    const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);

    const readExistingEvents = (): EventRecord[] => {
        try {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (saved) {
            const parsed = JSON.parse(saved);
            if (Array.isArray(parsed) && parsed.length > 0) {
            return parsed;
            }
        }
        } catch {
        // Fallback to seed data
        }
        return eventsJson;
    };

    const handlePostEvent = (e: React.FormEvent) => {
        e.preventDefault();
        if (!title.trim() || !location.trim() || !date) return;

        const existing = readExistingEvents();
        const nextNum = 100 + existing.length + 1;

        const newEvent: EventRecord = {
        id: `EVT-2026-${nextNum}`,
        title: title.trim(),
        category,
        date,
        time: time.trim() || "09:00 – 12:00 EAT",
        location: location.trim(),
        region,
        capacity: Number(capacity) || 50,
        status: postToUserSite ? "Published" : "Draft",
        postedToUserSite: postToUserSite,
        description:
            description.trim() ||
            "Official Social Enterprise Ethiopia member session and registration event.",
        registrants: [],
        };

        const updated = [newEvent, ...existing];
        try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
        } catch {
        // Ignore storage errors
        }

        if (postToUserSite) {
        router.push("/admin/events");
        return;
        }

        setTitle("");
        setLocation("");
        setDescription("");
        setFeedbackMsg(
        `"${newEvent.title}" has been saved as a Draft. Go back to Events to review or post it.`
        );
    };

    return (
        <div>
        <div className="dashboard-main-content">
            {/* Top Breadcrumb + Back to Events */}
            <header className="topbar">
            <div className="breadcrumb">
                <Link href="/admin">SEE Registry</Link>
                <span>/</span>
                <Link href="/admin/events">Events</Link>
                <span>/</span>
                <span className="breadcrumb-current">Create Event</span>
            </div>

            <Link href="/admin/events" className="table-header-link">
                <ArrowLeft size={15} /> Back to Events
            </Link>
            </header>

            {/* Page Hero */}
            <section className="hero-header">
            <div>
                <p className="cycle-eyebrow">USER PORTAL EVENT PUBLISHING</p>
                <h1 className="hero-title">Create Event</h1>
                <p className="hero-subtitle">
                Publish workshops, showcases, and forums directly to the
                user-facing website.
                </p>
            </div>

            
            </section>

            {feedbackMsg && (
            <div className="post-feedback-banner" role="status">
                <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <CheckCircle2 size={16} />
                {feedbackMsg}
                </span>
                <button
                type="button"
                className="close-drawer-btn"
                onClick={() => setFeedbackMsg(null)}
                aria-label="Dismiss notification"
                >
                <X size={15} />
                </button>
            </div>
            )}

            {/* Create & Post Event Form */}
            <section className="panel-card event-form-card">
            <div className="panel-header">
                <div>
                <h2 className="panel-title event-form-title-row">
                    <CalendarPlus size={19} color="#065f46" />
                    <span>Event Details</span>
                </h2>
                <p className="panel-subtitle">
                    Fill in the event schedule, venue, and registration details
                </p>
                </div>
            </div>

            <form onSubmit={handlePostEvent}>
                <div className="event-form-grid">
                <div className="event-field">
                    <label className="event-label" htmlFor="event-title">
                    Event Title *
                    </label>
                    <input
                    id="event-title"
                    type="text"
                    required
                    className="event-input"
                    placeholder="e.g., Women-Led Social Enterprise Pitch Day"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    />
                </div>

                <div className="event-field">
                    <label className="event-label" htmlFor="event-category">
                    Category
                    </label>
                    <select
                    id="event-category"
                    className="event-select"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    >
                    {CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                        {cat}
                        </option>
                    ))}
                    </select>
                </div>

                <div className="event-field">
                    <label className="event-label" htmlFor="event-region">
                    Region
                    </label>
                    <select
                    id="event-region"
                    className="event-select"
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                    >
                    {REGIONS.map((reg) => (
                        <option key={reg} value={reg}>
                        {reg}
                        </option>
                    ))}
                    </select>
                </div>

                <div className="event-field">
                    <label className="event-label" htmlFor="event-date">
                    Event Date *
                    </label>
                    <input
                    id="event-date"
                    type="date"
                    required
                    className="event-input"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    />
                </div>

                <div className="event-field">
                    <label className="event-label" htmlFor="event-time">
                    Time Slot
                    </label>
                    <input
                    id="event-time"
                    type="text"
                    className="event-input"
                    placeholder="09:30 – 12:30 EAT"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    />
                </div>

                <div className="event-field">
                    <label className="event-label" htmlFor="event-capacity">
                    Capacity (Seats)
                    </label>
                    <input
                    id="event-capacity"
                    type="number"
                    min={1}
                    max={2000}
                    className="event-input"
                    value={capacity}
                    onChange={(e) => setCapacity(Number(e.target.value))}
                    />
                </div>

                <div className="event-field event-field-full">
                    <label className="event-label" htmlFor="event-location">
                    Venue / Location *
                    </label>
                    <input
                    id="event-location"
                    type="text"
                    required
                    className="event-input"
                    placeholder="e.g., Addis Ababa — Hyatt Regency / Online"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    />
                </div>

                <div className="event-field event-field-full">
                    <label className="event-label" htmlFor="event-desc">
                    Event Overview (Shown on User Website)
                    </label>
                    <textarea
                    id="event-desc"
                    className="event-textarea"
                    placeholder="Describe eligibility, agenda, and what members will gain..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    />
                </div>
                </div>

                <div className="event-form-footer">
                <label className="publish-checkbox-label">
                    <input
                    type="checkbox"
                    checked={postToUserSite}
                    onChange={(e) => setPostToUserSite(e.target.checked)}
                    />
                    <span>Post immediately to user-side website</span>
                </label>

                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                    <Link href="/admin/events" className="suspend-toggle-btn">
                    Back to Events
                    </Link>
                    <button type="submit" className="post-event-btn">
                    <Plus size={16} /> Post Event
                    </button>
                </div>
                </div>
            </form>
            </section>
        </div>
        </div>
    );
    }