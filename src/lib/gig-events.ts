const AGG = "https://app.alpinegrooveguide.com";
const API = "https://api.alpinegrooveguide.com";
const ZONE = "America/Denver";
// This is Reid's existing public artist profile, not an authenticated/private feed.
export const artistSlug = "poole-and-the-gang";
export const artistUrl = `${AGG}/artists/${artistSlug}`;
export type Gig = { id: number; title: string; date: string; time: string | null; venue: string; url: string };
export type GigScheduleResult = { status: "ok" | "unavailable"; events: Gig[] };

export function mountainDay(now = new Date()) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: ZONE, year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
}

export function normalizeSchedule(data: unknown, today = mountainDay()): Gig[] {
  if (!data || typeof data !== "object" || !("events" in data) || !Array.isArray(data.events)) throw new Error("Invalid schedule");
  const unique = new Map<number, Gig>();
  for (const event of data.events) {
    if (!event || typeof event !== "object" || typeof event.id !== "number" || typeof event.title !== "string" || !event.title.trim() || typeof event.date !== "string" || !/^\d{4}-\d{2}-\d{2}/.test(event.date) || typeof event.slug !== "string" || !event.slug) continue;
    const date = event.date.slice(0, 10);
    if (date < today || event.status === "cancelled" || event.status === "canceled" || event.approved === false) continue;
    const time = typeof event.start_time === "string" && /^([01]\d|2[0-3]):[0-5]\d/.test(event.start_time) ? event.start_time.slice(0, 5) : null;
    unique.set(event.id, { id: event.id, title: event.title.trim(), date, time, venue: String(event.venue_name || event.location || "Venue details on AGG"), url: `${AGG}/eventRouter/${encodeURIComponent(event.slug)}` });
  }
  return [...unique.values()].sort((a,b) => a.date.localeCompare(b.date) || (a.time || "99").localeCompare(b.time || "99"));
}

export async function getGigSchedule(): Promise<GigScheduleResult> {
  try {
    const response = await fetch(`${API}/api/artists/${artistSlug}/schedule?limit=12&mode=upcoming`, { next: { revalidate: 300 }, signal: AbortSignal.timeout(6000) });
    if (!response.ok) throw new Error("Schedule unavailable");
    return { status: "ok", events: normalizeSchedule(await response.json()) };
  } catch {
    return { status: "unavailable", events: [] };
  }
}

export function displayDate(date: string) {
  return new Intl.DateTimeFormat("en-US", { weekday: "short", month: "short", day: "numeric", timeZone: "UTC" }).format(new Date(date + "T12:00:00Z"));
}

export function displayTime(time: string | null) {
  if (!time) return "Time to be announced";
  const [hour, minute] = time.split(":").map(Number);
  return `${hour % 12 || 12}:${String(minute).padStart(2, "0")} ${hour < 12 ? "AM" : "PM"} MT`;
}
