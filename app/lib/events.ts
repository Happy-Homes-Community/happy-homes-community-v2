import { getDocuments } from "outstatic/server";
import type { EventPageData } from "@/app/types/content";

const EVENT_FIELDS = [
    "eventDate",
    "location",
    "posterImage",
    "externalLink",
];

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

    return (documents as unknown as EventPageData[])
        .filter((event) => event.status === "published")
        .sort((a, b) => {
            const dateA = new Date(a.eventDate || a.publishedAt).getTime();
            const dateB = new Date(b.eventDate || b.publishedAt).getTime();
            return dateA - dateB;
        });
}

export async function getUpcomingEvents(limit = 3): Promise<EventPageData[]> {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const events = await getPublishedEvents();
    return events
        .filter((event) => {
            const eventDate = new Date(event.eventDate);
            if (Number.isNaN(eventDate.getTime())) {
                console.warn(`Event "${event.slug}" has an invalid eventDate "${event.eventDate}" and was skipped.`);
                return false;
            }
            return eventDate >= today;
        })
        .slice(0, limit);
}
