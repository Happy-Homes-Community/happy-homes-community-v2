import type { EventOccurrence, Recurrence } from "@/app/lib/events";
import type { EventItem } from "@/app/components/UpcomingEventCard";

const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/** Short label for recurring events, e.g. "Every Monday" or "Monthly". Empty for one-offs. */
export function recurrenceLabel(recurrence: Recurrence, date: string, weekdays: number[] = []): string {
    if (recurrence === "weekly") {
        const days = weekdays.length > 0 ? weekdays : [new Date(date).getUTCDay()];
        return `Every ${days.map((day) => WEEKDAYS[day]).join(" & ")}`;
    }
    if (recurrence === "monthly") return `Monthly on the ${ordinal(new Date(date).getUTCDate())}`;
    return "";
}

function ordinal(n: number): string {
    const mod100 = n % 100;
    if (mod100 >= 11 && mod100 <= 13) return `${n}th`;
    return `${n}${({ 1: "st", 2: "nd", 3: "rd" } as Record<number, string>)[n % 10] ?? "th"}`;
}

export function formatLongDate(date: string): string {
    return new Date(date).toLocaleDateString("en-GB", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC",
    });
}

/** Props for UpcomingEventCard, built from an event occurrence. */
export function toEventCard({ event, date, recurrence, weekdays }: EventOccurrence): EventItem {
    const eventDate = new Date(date);
    return {
        id: event.slug,
        month: eventDate.toLocaleString("en-GB", { month: "short", timeZone: "UTC" }),
        day: eventDate.toLocaleString("en-GB", { day: "2-digit", timeZone: "UTC" }),
        title: event.title,
        description: event.description
            || event.content.split("\n").find((line) => line.trim())?.replace(/^#+\s*/, "")
            || "",
        imageUrl: event.posterImage || "",
        link: `/events/${event.slug}`,
        repeats: recurrenceLabel(recurrence, date, weekdays),
    };
}
