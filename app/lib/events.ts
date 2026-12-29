import { getDocumentBySlug, getDocumentSlugs, getDocuments } from "outstatic/server";
import type { EventPageData } from "@/app/types/content";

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

export type Recurrence = "none" | "weekly" | "monthly";

export interface EventOccurrence {
    event: EventPageData;
    /** The next date this event happens (or its only date), as YYYY-MM-DD. */
    date: string;
    recurrence: Recurrence;
    /** For weekly events: the weekdays it runs on (0 = Sunday ... 6 = Saturday). */
    weekdays: number[];
}

const DAY_MS = 24 * 60 * 60 * 1000;
const MAX_SKIPS = 400; // safety cap so a long list of skipped dates can never loop forever

// --- Date helpers -----------------------------------------------------------
// Dates are handled as whole days (UTC midnight of the UK calendar date), so the
// time of day or the timezone the CMS saved them in can never shift an event.

const UK_DATE = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
});

function ukDay(date: Date): number {
    const parts = UK_DATE.formatToParts(date);
    const get = (type: string) => Number(parts.find((part) => part.type === type)?.value);
    return Date.UTC(get("year"), get("month") - 1, get("day"));
}

function toDay(value?: string): number | null {
    if (!value) return null;
    const parsed = new Date(value);
    if (Number.isNaN(parsed.getTime())) return null;
    return ukDay(parsed);
}

function todayInUk(): number {
    return ukDay(new Date());
}

function toIso(day: number): string {
    return new Date(day).toISOString().slice(0, 10);
}

const WEEKDAY_NAMES: Record<string, number> = {
    sun: 0, sunday: 0, mon: 1, monday: 1, tue: 2, tues: 2, tuesday: 2,
    wed: 3, weds: 3, wednesday: 3, thu: 4, thur: 4, thurs: 4, thursday: 4,
    fri: 5, friday: 5, sat: 6, saturday: 6,
};

export function parseRecurrence(value?: string): Recurrence {
    const normalised = (value || "").trim().toLowerCase();
    if (normalised === "weekly" || normalised === "monthly") return normalised;
    if (normalised && normalised !== "none") {
        console.warn(`Unknown recurrence "${value}" - use "weekly" or "monthly". Treating as a one-off event.`);
    }
    return "none";
}

/** "Monday, Wednesday" -> [1, 3]. Falls back to the start date's weekday when empty or invalid. */
function parseWeekdays(event: EventPageData, start: number): number[] {
    const names = (event.recurrenceDays || "").toLowerCase().split(/[^a-z]+/).filter(Boolean);
    const days = new Set<number>();
    for (const name of names) {
        if (name in WEEKDAY_NAMES) days.add(WEEKDAY_NAMES[name]);
        else if (name !== "and") console.warn(`Event "${event.slug}": unknown weekday "${name}" in recurrenceDays.`);
    }
    if (days.size === 0) days.add(new Date(start).getUTCDay());
    return [...days].sort((a, b) => a - b);
}

/** "2026-12-28, 04/01/2027" (YYYY-MM-DD or DD/MM/YYYY, comma separated) -> set of days. */
function parseSkippedDates(event: EventPageData): Set<number> {
    const skipped = new Set<number>();
    for (const raw of (event.skippedDates || "").split(/[,;\n]+/).map((item) => item.trim()).filter(Boolean)) {
        const iso = raw.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
        const uk = raw.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
        const parts = iso ? [iso[1], iso[2], iso[3]] : uk ? [uk[3], uk[2], uk[1]] : null;
        const day = parts ? Date.UTC(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2])) : NaN;
        if (Number.isNaN(day)) console.warn(`Event "${event.slug}": could not read skipped date "${raw}" (use YYYY-MM-DD).`);
        else skipped.add(day);
    }
    return skipped;
}

/** Same day-of-month as the start date, clamped to the month's last day (31st -> 30th/28th). */
function monthlyOccurrence(start: number, monthsAhead: number): number {
    const startDate = new Date(start);
    const target = new Date(Date.UTC(startDate.getUTCFullYear(), startDate.getUTCMonth() + monthsAhead, 1));
    const lastDay = new Date(Date.UTC(target.getUTCFullYear(), target.getUTCMonth() + 1, 0)).getUTCDate();
    return Date.UTC(target.getUTCFullYear(), target.getUTCMonth(), Math.min(startDate.getUTCDate(), lastDay));
}

function monthsBetween(a: number, b: number): number {
    const from = new Date(a);
    const to = new Date(b);
    return (to.getUTCFullYear() - from.getUTCFullYear()) * 12 + (to.getUTCMonth() - from.getUTCMonth());
}

/** First date of the repeating pattern on or after `day` (ignoring skipped dates and the end date). */
function patternOnOrAfter(recurrence: Recurrence, start: number, weekdays: number[], day: number): number {
    if (recurrence === "none") return start;
    const from = Math.max(day, start);
    if (recurrence === "weekly") {
        for (let i = 0; i < 7; i++) {
            if (weekdays.includes(new Date(from + i * DAY_MS).getUTCDay())) return from + i * DAY_MS;
        }
        return from;
    }
    const months = monthsBetween(start, from);
    const candidate = monthlyOccurrence(start, months);
    return candidate >= from ? candidate : monthlyOccurrence(start, months + 1);
}

/** Last date of the repeating pattern on or before `day`, or null if it is before the start. */
function patternOnOrBefore(recurrence: Recurrence, start: number, weekdays: number[], day: number): number | null {
    if (day < start) return null;
    if (recurrence === "none") return start;
    if (recurrence === "weekly") {
        for (let i = 0; i < 7; i++) {
            const candidate = day - i * DAY_MS;
            if (candidate < start) return null;
            if (weekdays.includes(new Date(candidate).getUTCDay())) return candidate;
        }
        return null;
    }
    const months = monthsBetween(start, day);
    const candidate = monthlyOccurrence(start, months);
    return candidate <= day ? candidate : monthlyOccurrence(start, months - 1);
}

function describe(event: EventPageData) {
    const start = toDay(event.eventDate);
    if (start === null) {
        console.warn(`Event "${event.slug}" has an invalid eventDate "${event.eventDate}" and was skipped.`);
        return null;
    }
    const recurrence = parseRecurrence(event.recurrence);
    return {
        start,
        recurrence,
        weekdays: parseWeekdays(event, start),
        skipped: recurrence === "none" ? new Set<number>() : parseSkippedDates(event),
        end: recurrence === "none" ? null : toDay(event.recurrenceEndDate),
    };
}

/** The first occurrence on or after `from`, or null if the event has finished. */
export function nextOccurrence(event: EventPageData, from = todayInUk()): EventOccurrence | null {
    const info = describe(event);
    if (!info) return null;
    const { start, recurrence, weekdays, skipped, end } = info;

    let next = patternOnOrAfter(recurrence, start, weekdays, from);
    for (let i = 0; i < MAX_SKIPS && skipped.has(next); i++) {
        next = patternOnOrAfter(recurrence, start, weekdays, next + DAY_MS);
    }

    if (next < from || skipped.has(next)) return null;
    if (end !== null && next > end) return null;

    return { event, date: toIso(next), recurrence, weekdays };
}

/** The last date a finished event happened (its only date, or the end of a series). Null if it never ends. */
export function lastOccurrence(event: EventPageData): EventOccurrence | null {
    const info = describe(event);
    if (!info) return null;
    const { start, recurrence, weekdays, skipped, end } = info;

    if (recurrence === "none") return { event, date: toIso(start), recurrence, weekdays };
    if (end === null) return null;

    let last = patternOnOrBefore(recurrence, start, weekdays, end);
    for (let i = 0; i < MAX_SKIPS && last !== null && skipped.has(last); i++) {
        last = patternOnOrBefore(recurrence, start, weekdays, last - DAY_MS);
    }
    if (last === null || skipped.has(last)) return null;

    return { event, date: toIso(last), recurrence, weekdays };
}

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

    return (documents as unknown as EventPageData[]).filter((event) => event.status === "published");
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
    return document as unknown as EventPageData;
}

export function getEventSlugs(): string[] {
    return getDocumentSlugs("events");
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
