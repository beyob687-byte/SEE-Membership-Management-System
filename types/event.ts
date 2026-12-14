export interface EventItem {
  id: string;
  event_name: string;
  description?: string | null;
  image_url?: string | null;
  registration_url?: string | null;
  organization_name?: string | null;
  event_date?: string | null;
  created_at?: string | null;
  updated_at?: string | null;
  // Legacy Supabase field fallbacks
  "Organization-name"?: string | null;
  event_Date?: string | null;
}

export type EventsApiResponse = EventItem[] | { events: EventItem[] };
