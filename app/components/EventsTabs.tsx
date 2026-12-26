"use client";

import { useState } from "react";
import UpcomingEventCard, { type EventItem } from "@/app/components/UpcomingEventCard";

interface EventsTabsProps {
    upcoming: EventItem[];
    past: EventItem[];
}

export default function EventsTabs({ upcoming, past }: EventsTabsProps) {
    const [tab, setTab] = useState<"upcoming" | "past">("upcoming");
    const events = tab === "upcoming" ? upcoming : past;

    return (
        <div>
            <div role="tablist" className="tabs tabs-border justify-center mb-10">
                <button
                    role="tab"
                    className={`tab text-lg font-semibold ${tab === "upcoming" ? "tab-active text-primary" : ""}`}
                    aria-selected={tab === "upcoming"}
                    onClick={() => setTab("upcoming")}
                >
                    Upcoming ({upcoming.length})
                </button>
                <button
                    role="tab"
                    className={`tab text-lg font-semibold ${tab === "past" ? "tab-active text-primary" : ""}`}
                    aria-selected={tab === "past"}
                    onClick={() => setTab("past")}
                >
                    Past ({past.length})
                </button>
            </div>

            {events.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {events.map((event) => (
                        <UpcomingEventCard key={event.id} {...event} />
                    ))}
                </div>
            ) : (
                <p className="text-center text-gray-600 py-16">
                    {tab === "upcoming"
                        ? "No upcoming events right now. Please check back soon!"
                        : "No past events yet."}
                </p>
            )}
        </div>
    );
}
