import { describe, expect, it } from "vitest";
import { lastOccurrence, nextOccurrence } from "@/app/lib/eventDates";
import { recurrenceLabel } from "@/app/lib/eventFormat";
import type { EventPageData } from "@/app/types/content";

const day = (iso: string) => Date.UTC(+iso.slice(0, 4), +iso.slice(5, 7) - 1, +iso.slice(8, 10));

// 2026-05-11 is a Monday.
const event = (overrides: Partial<EventPageData> = {}): EventPageData => ({
    slug: "test-event",
    title: "Test event",
    content: "",
    publishedAt: "2026-01-01T00:00:00.000Z",
    status: "published",
    author: { name: "Test", picture: "" },
    eventDate: "2026-05-11T00:00:00.000Z",
    ...overrides,
} as EventPageData);

const next = (e: EventPageData, from: string) => nextOccurrence(e, day(from))?.date ?? null;

describe("one-off events", () => {
    it("is upcoming until its date has passed", () => {
        expect(next(event(), "2026-05-11")).toBe("2026-05-11");
        expect(next(event(), "2026-05-12")).toBeNull();
    });
});

describe("weekly events", () => {
    const weekly = event({ recurrence: "weekly" });

    it("finds the next matching weekday", () => {
        expect(next(weekly, "2026-12-26")).toBe("2026-12-28");
        expect(next(weekly, "2026-12-29")).toBe("2027-01-04");
    });

    it("ignores capitals and spaces in the recurrence field", () => {
        expect(next(event({ recurrence: " Weekly " }), "2026-12-26")).toBe("2026-12-28");
    });

    it("supports several weekdays and still returns a single next date", () => {
        const twice = event({ recurrence: "weekly", recurrenceDays: "Monday, Wednesday" });
        expect(next(twice, "2026-12-29")).toBe("2026-12-30");
        expect(next(twice, "2026-12-31")).toBe("2027-01-04");
    });

    it("never starts before the event date", () => {
        expect(next(event({ recurrence: "weekly", eventDate: "2027-02-03T00:00:00.000Z" }), "2026-12-26")).toBe("2027-02-03");
    });

    it("skips cancelled dates (YYYY-MM-DD and DD/MM/YYYY)", () => {
        expect(next(event({ recurrence: "weekly", skippedDates: "2026-12-28" }), "2026-12-26")).toBe("2027-01-04");
        expect(next(event({ recurrence: "weekly", skippedDates: "28/12/2026" }), "2026-12-26")).toBe("2027-01-04");
    });

    it("stops after the end date", () => {
        const ended = event({ recurrence: "weekly", recurrenceEndDate: "2026-06-01T00:00:00.000Z" });
        expect(next(ended, "2026-12-26")).toBeNull();
        expect(lastOccurrence(ended)?.date).toBe("2026-06-01");
    });
});

describe("monthly events", () => {
    it("repeats on the same day of the month", () => {
        expect(next(event({ recurrence: "monthly" }), "2026-12-26")).toBe("2027-01-11");
    });

    it("moves a 31st to the end of shorter months", () => {
        expect(next(event({ recurrence: "monthly", eventDate: "2026-01-31T00:00:00.000Z" }), "2027-02-01")).toBe("2027-02-28");
    });
});

describe("dates are read as UK calendar days", () => {
    it("treats British Summer Time midnight (saved as 23:00Z) as the next day", () => {
        expect(next(event({ eventDate: "2026-05-10T23:00:00.000Z" }), "2026-05-01")).toBe("2026-05-11");
    });
});

describe("bad CMS content", () => {
    it("treats a missing date as 'not an event' instead of throwing", () => {
        expect(nextOccurrence(event({ eventDate: undefined as unknown as string }), day("2026-12-26"))).toBeNull();
    });

    it("treats an unknown recurrence value as a one-off", () => {
        expect(next(event({ recurrence: "fortnightly" }), "2026-05-01")).toBe("2026-05-11");
    });
});

describe("recurrence labels", () => {
    it("describes weekly and monthly events", () => {
        expect(recurrenceLabel("weekly", "2026-12-28", [1, 3])).toBe("Every Monday & Wednesday");
        expect(recurrenceLabel("weekly", "2026-12-28")).toBe("Every Monday");
        expect(recurrenceLabel("monthly", "2026-12-11")).toBe("Monthly on the 11th");
        expect(recurrenceLabel("none", "2026-12-11")).toBe("");
    });
});
