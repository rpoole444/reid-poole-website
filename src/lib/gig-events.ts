const ALPINE_ARTIST_URL =
  "https://app.alpinegrooveguide.com/artists/poole-and-the-gang";
const ALPINE_EVENT_URL =
  "https://app.alpinegrooveguide.com/eventRouter";
const SITE_URL = "https://www.reidpoole.com";
const MOUNTAIN_TIME_ZONE = "America/Denver";

type AlpineEvent = {
  id: number;
  title: string;
  description: string | null;
  location: string | null;
  date: string;
  genre: string | null;
  website_link: string | null;
  venue_name: string | null;
  address: string | null;
  poster: string | null;
  start_time: string | null;
  end_time: string | null;
  slug: string | null;
  display_image_url: string | null;
};

type AlpineNextData = {
  props?: {
    pageProps?: {
      artist?: {
        events?: unknown;
      };
    };
  };
};

type EventJsonLd = {
  "@type": "MusicEvent";
  "@id": string;
  name: string;
  url: string;
  startDate: string;
  endDate?: string;
  image?: string[];
  description?: string;
  eventStatus: "https://schema.org/EventScheduled";
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode";
  location: {
    "@type": "Place";
    name: string;
    address: string;
  };
  performer: {
    "@id": string;
  };
  organizer: {
    "@type": "Organization";
    name: "Alpine Groove Guide";
    url: "https://app.alpinegrooveguide.com";
  };
  offers?: {
    "@type": "Offer";
    url: string;
    availability: "https://schema.org/InStock";
  };
};

export type GigEventJsonLdGraph = {
  "@context": "https://schema.org";
  "@graph": EventJsonLd[];
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function asString(value: unknown): string | null {
  return typeof value === "string" && value.trim() ? value.trim() : null;
}

function asNumber(value: unknown): number | null {
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}

function normalizeEvent(value: unknown): AlpineEvent | null {
  if (!isRecord(value)) {
    return null;
  }

  const id = asNumber(value.id);
  const title = asString(value.title);
  const date = asString(value.date);

  if (id === null || !title || !date) {
    return null;
  }

  return {
    id,
    title,
    date,
    description: asString(value.description),
    location: asString(value.location),
    genre: asString(value.genre),
    website_link: asString(value.website_link),
    venue_name: asString(value.venue_name),
    address: asString(value.address),
    poster: asString(value.poster),
    start_time: asString(value.start_time),
    end_time: asString(value.end_time),
    slug: asString(value.slug),
    display_image_url: asString(value.display_image_url),
  };
}

function extractNextData(html: string): AlpineNextData | null {
  const match = html.match(
    /<script id="__NEXT_DATA__" type="application\/json">([\s\S]*?)<\/script>/,
  );

  if (!match?.[1]) {
    return null;
  }

  try {
    return JSON.parse(match[1]) as AlpineNextData;
  } catch {
    return null;
  }
}

function cleanDescription(markdown: string | null): string | undefined {
  if (!markdown) {
    return undefined;
  }

  return markdown
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/[_#>`]/g, "")
    .replace(/\[(.*?)\]\(.*?\)/g, "$1")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 500);
}

function getDatePart(date: string): string {
  return date.slice(0, 10);
}

function normalizeTime(time: string | null): string {
  return time?.slice(0, 8) || "19:00:00";
}

function getMountainOffset(datePart: string): string {
  const dateAtNoonUtc = new Date(`${datePart}T12:00:00Z`);
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: MOUNTAIN_TIME_ZONE,
    timeZoneName: "shortOffset",
  }).formatToParts(dateAtNoonUtc);
  const timeZoneName = parts.find((part) => part.type === "timeZoneName")?.value;
  const match = timeZoneName?.match(/GMT([+-])(\d{1,2})(?::(\d{2}))?/);

  if (!match) {
    return "-07:00";
  }

  const [, sign, hour, minute = "00"] = match;
  return `${sign}${hour.padStart(2, "0")}:${minute}`;
}

function toMountainDateTime(date: string, time: string | null): string {
  const datePart = getDatePart(date);
  return `${datePart}T${normalizeTime(time)}${getMountainOffset(datePart)}`;
}

function getEventUrl(event: AlpineEvent): string {
  return event.slug ? `${ALPINE_EVENT_URL}/${event.slug}` : ALPINE_ARTIST_URL;
}

function toEventJsonLd(event: AlpineEvent): EventJsonLd {
  const url = getEventUrl(event);
  const address = event.address || event.location || "Colorado, USA";
  const venueName = event.venue_name || event.location || "Live music venue";
  const image = event.display_image_url || event.poster;
  const description = cleanDescription(event.description);

  return {
    "@type": "MusicEvent",
    "@id": `${SITE_URL}/#gig-${event.id}`,
    name: event.title,
    url,
    startDate: toMountainDateTime(event.date, event.start_time),
    ...(event.end_time
      ? { endDate: toMountainDateTime(event.date, event.end_time) }
      : {}),
    ...(image ? { image: [image] } : {}),
    ...(description ? { description } : {}),
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Place",
      name: venueName,
      address,
    },
    performer: {
      "@id": `${SITE_URL}/#reid-poole`,
    },
    organizer: {
      "@type": "Organization",
      name: "Alpine Groove Guide",
      url: "https://app.alpinegrooveguide.com",
    },
    ...(event.website_link
      ? {
          offers: {
            "@type": "Offer",
            url: event.website_link,
            availability: "https://schema.org/InStock",
          },
        }
      : {}),
  };
}

export async function getGigEventJsonLd(): Promise<GigEventJsonLdGraph | null> {
  try {
    const response = await fetch(ALPINE_ARTIST_URL, {
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      return null;
    }

    const html = await response.text();
    const nextData = extractNextData(html);
    const events = nextData?.props?.pageProps?.artist?.events;

    if (!Array.isArray(events)) {
      return null;
    }

    const graph = events
      .map(normalizeEvent)
      .filter((event): event is AlpineEvent => event !== null)
      .map(toEventJsonLd);

    return graph.length
      ? {
          "@context": "https://schema.org",
          "@graph": graph,
        }
      : null;
  } catch {
    return null;
  }
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
