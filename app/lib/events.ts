import { getDocumentBySlug, getDocuments } from "outstatic/server";
import type { EventPageData } from "@/app/types/content";
import { hasValidDate, nextOccurrence, lastOccurrence, type EventOccurrence } from "@/app/lib/eventDates";

export { nextOccurrence, lastOccurrence, parseRecurrence } from "@/app/lib/eventDates";
export type { EventOccurrence, Recurrence } from "@/app/lib/eventDates";

const EVENT_FIELDS = [
    "description",
    "eventDate",
    "eventTime",
    "location",
    "posterImage",
    "externalLink",
    "recurrence",
    "recurrenceDays",
    "recurrenceEndDate",
    "skippedDates",
];

// --- Queries ----------------------------------------------------------------

export async function getPublishedEvents(): Promise<EventPageData[]> {
    const documents = await getDocuments("events", [
        "title",
        "publishedAt",
        "status",
        "author",
        "slug",
        "content",
        ...EVENT_FIELDS,
    ]);

    // An event without a readable date can't be placed on the site. Skip it (with a warning)
    // instead of letting one bad CMS entry break the whole build.
    return (documents as unknown as EventPageData[]).filter(
        (event) => event.status === "published" && hasValidDate(event),
    );
}


export async function getEventBySlug(slug: string): Promise<EventPageData | null> {
    const document = await getDocumentBySlug("events", slug, [
        "title",
        "publishedAt",
        "status",
        "author",
        "slug",
        "content",
        ...EVENT_FIELDS,
    ]);

    if (!document || document.status !== "published") return null;
    const event = document as unknown as EventPageData;
    return hasValidDate(event) ? event : null;
}

/** Slugs of events that can actually be shown (published, with a valid date). */
export async function getEventSlugs(): Promise<string[]> {
    return (await getPublishedEvents()).map((event) => event.slug);
}

/** Upcoming events, soonest first. A recurring event appears once, at its next date. */
export async function getUpcomingEvents(limit = 3): Promise<EventOccurrence[]> {
    const events = await getPublishedEvents();
    return events
        .map((event) => nextOccurrence(event))
        .filter((occurrence): occurrence is EventOccurrence => occurrence !== null)
        .sort((a, b) => a.date.localeCompare(b.date))
        .slice(0, limit);
}

/**
 * Every event, split for the events page. A recurring event that is still running
 * appears once under upcoming (at its next date); finished events go under past.
 */
export async function getEventsByTime(): Promise<{ upcoming: EventOccurrence[]; past: EventOccurrence[] }> {
    const events = await getPublishedEvents();
    const upcoming: EventOccurrence[] = [];
    const past: EventOccurrence[] = [];

    for (const event of events) {
        const next = nextOccurrence(event);
        if (next) {
            upcoming.push(next);
            continue;
        }
        const last = lastOccurrence(event);
        if (last) past.push(last);
    }

    upcoming.sort((a, b) => a.date.localeCompare(b.date));
    past.sort((a, b) => b.date.localeCompare(a.date));
    return { upcoming, past };
}
