export interface EventItem {
  id: string;
  event_name: string;
  description?: string | null;
  image_url?: string | null;
  registration_url?: string | null;
  created_at?: string | null;
  updated_at?: string | null;
  "Organization-name"?: string | null;
  event_Date?: string | null;
}

export type EventsApiResponse = EventItem[] | { events: EventItem[] };
