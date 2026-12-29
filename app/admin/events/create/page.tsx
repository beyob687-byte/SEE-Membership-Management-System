"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, CalendarPlus, Plus } from "lucide-react";
import { ApiError } from "@/lib/api";
import { createAdminEvent } from "@/lib/admin-api";
import "../../overview.css";
import "../../applications/applications.css";
import "../events.css";

export default function CreateEventPage() {
  const router = useRouter();

  const [eventName, setEventName] = useState("");
  const [organizationName, setOrganizationName] = useState(
    "Social Enterprise Ethiopia"
  );
  const [eventDate, setEventDate] = useState("");
  const [registrationUrl, setRegistrationUrl] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [description, setDescription] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!eventName.trim()) {
      setErrorMessage("Event name is required.");
      return;
    }

    setSubmitting(true);
    setErrorMessage(null);
    try {
      await createAdminEvent({
        event_name: eventName.trim(),
        organization_name: organizationName.trim() || null,
        event_date: eventDate || null,
        registration_url: registrationUrl.trim() || null,
        image_url: imageUrl.trim() || null,
        description: description.trim() || null,
      });
      router.push("/admin/events");
    } catch (err) {
      setErrorMessage(
        err instanceof ApiError
          ? err.message
          : "Could not create event. Please check your inputs and try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="dashboard-main-content">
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

      <section className="hero-header">
        <div>
          <p className="cycle-eyebrow">PUBLISH TO PORTAL</p>
          <h1 className="hero-title">Create New Event</h1>
          <p className="hero-subtitle">
            Publish a new workshop, meetup, or forum directly to the PostgreSQL
            events table.
          </p>
        </div>
      </section>

      <section className="panel-card" style={{ maxWidth: 760 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            marginBottom: 18,
            paddingBottom: 14,
            borderBottom: "1px solid #e2e8f0",
          }}
        >
          <CalendarPlus size={20} color="#065f46" />
          <strong style={{ fontSize: 16 }}>Event Details</strong>
        </div>

        {errorMessage && (
          <div
            style={{
              marginBottom: 16,
              padding: 12,
              borderRadius: 8,
              background: "#fef2f2",
              border: "1px solid #fecaca",
              color: "#991b1b",
              fontSize: 13.5,
            }}
          >
            {errorMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} className="create-event-form">
          <div className="form-group">
            <label htmlFor="event_name">Event Title *</label>
            <input
              id="event_name"
              type="text"
              required
              placeholder="e.g., Annual Social Enterprise Impact Forum 2026"
              value={eventName}
              onChange={(e) => setEventName(e.target.value)}
            />
          </div>

          <div className="info-grid-2">
            <div className="form-group">
              <label htmlFor="organization_name">Host / Organization</label>
              <input
                id="organization_name"
                type="text"
                placeholder="Social Enterprise Ethiopia"
                value={organizationName}
                onChange={(e) => setOrganizationName(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="event_date">Event Date</label>
              <input
                id="event_date"
                type="date"
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
              />
            </div>
          </div>

          <div className="info-grid-2">
            <div className="form-group">
              <label htmlFor="registration_url">Registration URL</label>
              <input
                id="registration_url"
                type="url"
                placeholder="https://forms.gle/..."
                value={registrationUrl}
                onChange={(e) => setRegistrationUrl(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="image_url">Cover Image URL</label>
              <input
                id="image_url"
                type="url"
                placeholder="https://..."
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              rows={5}
              placeholder="Describe the agenda, target audience, and key takeaways..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="decision-btn-row" style={{ marginTop: 18 }}>
            <button
              type="submit"
              className="approve-action-btn"
              disabled={submitting}
            >
              <Plus size={16} />
              {submitting ? "Publishing..." : "Publish Event"}
            </button>
            <Link
              href="/admin/events"
              className="return-action-btn"
              style={{ textDecoration: "none" }}
            >
              Cancel
            </Link>
          </div>
        </form>
      </section>
    </div>
  );
}
