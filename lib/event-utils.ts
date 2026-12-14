import { EventItem } from "@/types/event";

/**
 * Returns the raw event date string from either the backend `event_date`
 * or legacy `event_Date` field.
 */
export function getEventDateValue(event: EventItem): string | null | undefined {
  return event.event_date ?? event.event_Date;
}

/**
 * Formats a YYYY-MM-DD or ISO date string into "Month Day, Year" (e.g. "December 5, 2026")
 * Parses date parts directly in UTC to prevent day-shifting due to local time zones.
 * Returns an empty string if date is missing or invalid.
 */
export function formatEventDate(dateString?: string | null): string {
  if (!dateString || typeof dateString !== "string") {
    return "";
  }

  const cleanStr = dateString.trim().split("T")[0];
  const parts = cleanStr.split("-");

  if (parts.length !== 3) {
    return "";
  }

  const year = parseInt(parts[0], 10);
  const month = parseInt(parts[1], 10);
  const day = parseInt(parts[2], 10);

  if (
    isNaN(year) ||
    isNaN(month) ||
    isNaN(day) ||
    month < 1 ||
    month > 12 ||
    day < 1 ||
    day > 31
  ) {
    return "";
  }

  try {
    const date = new Date(Date.UTC(year, month - 1, day));
    if (isNaN(date.getTime())) {
      return "";
    }

    return new Intl.DateTimeFormat("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC",
    }).format(date);
  } catch {
    return "";
  }
}

/**
 * Safely extracts and trims the organization name from the event object.
 * Supports backend `organization_name` and legacy `"Organization-name"`.
 */
export function getOrganizationName(event: EventItem): string {
  const org = event.organization_name ?? event["Organization-name"];
  if (!org || typeof org !== "string") {
    return "";
  }
  return org.replace(/[\r\n]+/g, " ").trim();
}

/**
 * Sorts events by event_date ascending (soonest first).
 * Events with no date or invalid date go to the end of the list.
 */
export function sortEventsByDateAsc(events: EventItem[]): EventItem[] {
  return [...events].sort((a, b) => {
    const dateA = getEventDateValue(a)?.trim();
    const dateB = getEventDateValue(b)?.trim();

    if (dateA && dateB) {
      return dateA.localeCompare(dateB);
    }
    if (dateA && !dateB) return -1;
    if (!dateA && dateB) return 1;
    return 0;
  });
}

/**
 * Normalizes API response to always return an array of EventItem.
 * Handles both raw arrays and { events: [...] } structures.
 */
export function normalizeEventsResponse(data: unknown): EventItem[] {
  if (!data) return [];
  if (Array.isArray(data)) return data;
  if (
    typeof data === "object" &&
    data !== null &&
    "events" in data &&
    Array.isArray((data as { events: unknown }).events)
  ) {
    return (data as { events: EventItem[] }).events;
  }
  return [];
}

/**
 * Generates initials for event fallback placeholder.
 */
export function getEventInitials(eventName?: string | null): string {
  if (!eventName || typeof eventName !== "string") return "EV";
  const words = eventName.trim().split(/\s+/).slice(0, 2);
  return words.map((w) => w[0]?.toUpperCase() || "").join("") || "EV";
}
