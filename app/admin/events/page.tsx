"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Calendar,
  Building2,
  X,
  Download,
  Plus,
  Trash2,
  RefreshCw,
  ExternalLink,
  Pencil,
} from "lucide-react";
import { useAuth } from "@/components/AuthProvider";
import { ApiError } from "@/lib/api";
import {
  deleteAdminEvent,
  fetchAdminEvents,
  updateAdminEvent,
} from "@/lib/admin-api";
import { ROUTES } from "@/lib/routes";
import type { EventItem } from "@/types/event";
import { formatShortDate } from "../lib/admin-mappers";
import "../overview.css";
import "../applications/applications.css";
import "../members/members.css";
import "./events.css";

const EVENT_TABS = ["All", "Upcoming", "Past"] as const;

export default function EventsManagementPage() {
  const router = useRouter();
  const { logout } = useAuth();

  const [events, setEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<string>("All");
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);

  const [editName, setEditName] = useState("");
  const [editOrg, setEditOrg] = useState("");
  const [editDate, setEditDate] = useState("");
  const [editRegUrl, setEditRegUrl] = useState("");
  const [editImageUrl, setEditImageUrl] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const loadEvents = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const list = await fetchAdminEvents();
      setEvents(list);
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        logout();
        router.replace(ROUTES.LOGIN);
        return;
      }
      setError(
        err instanceof ApiError
          ? err.message
          : "Could not load events from the backend."
      );
    } finally {
      setLoading(false);
    }
  }, [logout, router]);

  useEffect(() => {
    let active = true;
    fetchAdminEvents()
      .then((list) => {
        if (!active) return;
        setEvents(list);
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
            : "Could not load events from the backend."
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [logout, router]);

  const isPastEvent = (ev: EventItem) => {
    if (!ev.event_date) return false;
    const d = new Date(ev.event_date);
    if (Number.isNaN(d.getTime())) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return d.getTime() < today.getTime();
  };

  const filteredEvents = useMemo(() => {
    if (activeTab === "Upcoming") return events.filter((e) => !isPastEvent(e));
    if (activeTab === "Past") return events.filter((e) => isPastEvent(e));
    return events;
  }, [events, activeTab]);

  const openManageDrawer = (ev: EventItem) => {
    setSelectedEvent(ev);
    setEditName(ev.event_name || "");
    setEditOrg(ev.organization_name || "");
    setEditDate(ev.event_date ? ev.event_date.slice(0, 10) : "");
    setEditRegUrl(ev.registration_url || "");
    setEditImageUrl(ev.image_url || "");
    setEditDescription(ev.description || "");
    setFeedback(null);
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEvent || !editName.trim()) return;
    setBusy(true);
    setFeedback(null);
    try {
      const updated = await updateAdminEvent(selectedEvent.id, {
        event_name: editName.trim(),
        organization_name: editOrg.trim() || null,
        event_date: editDate || null,
        registration_url: editRegUrl.trim() || null,
        image_url: editImageUrl.trim() || null,
        description: editDescription.trim() || null,
      });
      setEvents((prev) =>
        prev.map((item) => (item.id === updated.id ? updated : item))
      );
      setSelectedEvent(updated);
      setFeedback("Event updated successfully.");
    } catch (err) {
      setFeedback(
        err instanceof ApiError ? err.message : "Failed to update event."
      );
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async (id: string) => {
    setBusy(true);
    setFeedback(null);
    try {
      await deleteAdminEvent(id);
      setEvents((prev) => prev.filter((item) => item.id !== id));
      setSelectedEvent(null);
    } catch (err) {
      setFeedback(
        err instanceof ApiError ? err.message : "Failed to delete event."
      );
    } finally {
      setBusy(false);
    }
  };

  const handleExportCsv = () => {
    const headers = [
      "ID",
      "Event Name",
      "Organization",
      "Event Date",
      "Registration URL",
    ];
    const rows = filteredEvents.map((e) => [
      e.id,
      `"${(e.event_name || "").replace(/"/g, '""')}"`,
      `"${(e.organization_name || "").replace(/"/g, '""')}"`,
      `"${e.event_date ? e.event_date.slice(0, 10) : ""}"`,
      `"${e.registration_url || ""}"`,
    ]);
    const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "SEE_Events.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const upcomingCount = events.filter((e) => !isPastEvent(e)).length;
  const pastCount = events.filter((e) => isPastEvent(e)).length;

  return (
    <div>
      <div className="dashboard-main-content">
        <header className="topbar">
          <div className="breadcrumb">
            <Link href="/admin">SEE Registry</Link>
            <span>/</span>
            <span className="breadcrumb-current">Events</span>
          </div>

          <div className="topbar-actions">
            <button
              type="button"
              className="export-btn"
              onClick={() => void loadEvents()}
              disabled={loading}
            >
              <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
              Refresh
            </button>
            <button
              type="button"
              className="export-btn"
              onClick={handleExportCsv}
              disabled={filteredEvents.length === 0}
            >
              <Download size={15} /> Export CSV
            </button>
            <Link
              href="/admin/events/create"
              className="approve-action-btn"
              style={{
                textDecoration: "none",
                padding: "8px 14px",
                fontSize: 13.5,
              }}
            >
              <Plus size={15} /> Create Event
            </Link>
          </div>
        </header>

        <section className="hero-header">
          <div>
            <p className="cycle-eyebrow">LIVE PORTAL EVENTS</p>
            <h1 className="hero-title">Events Management</h1>
            <p className="hero-subtitle">
              Events published here are stored in PostgreSQL and displayed
              directly on the public Events page.
            </p>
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
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span>{error}</span>
            <button
              type="button"
              className="review-btn"
              onClick={() => void loadEvents()}
            >
              Retry
            </button>
          </div>
        )}

        <section className="members-summary-strip">
          <div className="member-mini-stat">
            <span className="member-mini-label">Total Events</span>
            <span className="member-mini-val tabular-nums">
              {loading ? "—" : events.length}
            </span>
          </div>
          <div className="member-mini-stat">
            <span className="member-mini-label">Upcoming Events</span>
            <span
              className="member-mini-val tabular-nums"
              style={{ color: "#163149" }}
            >
              {loading ? "—" : upcomingCount}
            </span>
          </div>
          <div className="member-mini-stat">
            <span className="member-mini-label">Past Events</span>
            <span
              className="member-mini-val tabular-nums"
              style={{ color: "#475569" }}
            >
              {loading ? "—" : pastCount}
            </span>
          </div>
        </section>

        <div className="apps-filter-bar">
          <div className="filter-tabs">
            {EVENT_TABS.map((tab) => {
              const count =
                tab === "All"
                  ? events.length
                  : tab === "Upcoming"
                    ? upcomingCount
                    : pastCount;
              return (
                <button
                  key={tab}
                  type="button"
                  className={`filter-tab-btn ${
                    activeTab === tab ? "active" : ""
                  }`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab}
                  <span className="tab-count tabular-nums">{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        <section className="panel-card">
          <div className="table-scroll">
            <table className="apps-table">
              <thead>
                <tr>
                  <th>Event Name</th>
                  <th>Organization</th>
                  <th>Date</th>
                  <th>Registration</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {loading && (
                  <tr>
                    <td
                      colSpan={6}
                      style={{ textAlign: "center", padding: "32px", color: "#64748b" }}
                    >
                      Loading events...
                    </td>
                  </tr>
                )}

                {!loading &&
                  filteredEvents.map((ev) => {
                    const past = isPastEvent(ev);
                    return (
                      <tr key={ev.id}>
                        <td>
                          <div className="enterprise-name">{ev.event_name}</div>
                          {ev.description && (
                            <div
                              className="enterprise-sub"
                              style={{
                                maxWidth: 340,
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                whiteSpace: "nowrap",
                              }}
                            >
                              {ev.description}
                            </div>
                          )}
                        </td>
                        <td>{ev.organization_name || "Social Enterprise Ethiopia"}</td>
                        <td className="tabular-nums">
                          {formatShortDate(ev.event_date)}
                        </td>
                        <td>
                          {ev.registration_url ? (
                            <a
                              href={ev.registration_url}
                              target="_blank"
                              rel="noreferrer"
                              className="table-header-link"
                              style={{ display: "inline-flex", alignItems: "center", gap: 4 }}
                            >
                              Link <ExternalLink size={13} />
                            </a>
                          ) : (
                            "—"
                          )}
                        </td>
                        <td>
                          <span
                            className={`status-pill ${
                              past ? "suspended-member" : "active-member"
                            }`}
                          >
                            {past ? "Past" : "Upcoming"}
                          </span>
                        </td>
                        <td>
                          <button
                            type="button"
                            className="review-btn"
                            onClick={() => openManageDrawer(ev)}
                          >
                            <Pencil size={13} style={{ marginRight: 4 }} />
                            Manage
                          </button>
                        </td>
                      </tr>
                    );
                  })}

                {!loading && filteredEvents.length === 0 && (
                  <tr>
                    <td
                      colSpan={6}
                      style={{
                        textAlign: "center",
                        padding: "36px",
                        color: "#94a3b8",
                      }}
                    >
                      No events found. Click &ldquo;Create Event&rdquo; to publish one.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {selectedEvent && (
        <div
          className="drawer-backdrop"
          onClick={() => setSelectedEvent(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="review-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-top-bar no-print">
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Calendar size={18} color="#163149" />
                <strong style={{ fontSize: 15 }}>Edit / Manage Event</strong>
              </div>
              <button
                type="button"
                className="close-drawer-btn"
                onClick={() => setSelectedEvent(null)}
                aria-label="Close drawer"
              >
                <X size={17} />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="create-event-form">
              {feedback && (
                <div
                  style={{
                    marginBottom: 12,
                    padding: 10,
                    borderRadius: 8,
                    background: "#f0fdf4",
                    color: "#163149",
                    fontSize: 13,
                    fontWeight: 500,
                  }}
                >
                  {feedback}
                </div>
              )}

              <div className="form-group">
                <label htmlFor="edit-event-name">Event Name *</label>
                <input
                  id="edit-event-name"
                  type="text"
                  required
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label htmlFor="edit-event-org">Organization Name</label>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <Building2 size={15} color="#64748b" />
                  <input
                    id="edit-event-org"
                    type="text"
                    value={editOrg}
                    onChange={(e) => setEditOrg(e.target.value)}
                    style={{ flex: 1 }}
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="edit-event-date">Event Date</label>
                <input
                  id="edit-event-date"
                  type="date"
                  value={editDate}
                  onChange={(e) => setEditDate(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label htmlFor="edit-event-reg">Registration URL</label>
                <input
                  id="edit-event-reg"
                  type="url"
                  placeholder="https://..."
                  value={editRegUrl}
                  onChange={(e) => setEditRegUrl(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label htmlFor="edit-event-img">Cover Image URL</label>
                <input
                  id="edit-event-img"
                  type="url"
                  placeholder="https://..."
                  value={editImageUrl}
                  onChange={(e) => setEditImageUrl(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label htmlFor="edit-event-desc">Description</label>
                <textarea
                  id="edit-event-desc"
                  rows={4}
                  value={editDescription}
                  onChange={(e) => setEditDescription(e.target.value)}
                />
              </div>

              <div className="decision-btn-row" style={{ marginTop: 16 }}>
                <button
                  type="submit"
                  className="approve-action-btn"
                  disabled={busy}
                >
                  Save Changes
                </button>
                <button
                  type="button"
                  className="reject-action-btn"
                  disabled={busy}
                  onClick={() => void handleDelete(selectedEvent.id)}
                >
                  <Trash2 size={15} /> Delete Event
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
