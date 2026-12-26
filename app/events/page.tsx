import type { Metadata } from "next";
import EventsTabs from "@/app/components/EventsTabs";
import { getEventsByTime } from "@/app/lib/events";
import { toEventCard } from "@/app/lib/eventFormat";

export const metadata: Metadata = {
    title: "Events | Happy Homes Community",
    description: "Upcoming and past events from Happy Homes Community.",
};

// "Upcoming" and "past" depend on today's date, so refresh regularly.
export const revalidate = 60;

export default async function EventsPage() {
    const { upcoming, past } = await getEventsByTime();

    return (
        <main className="bg-base-100 font-sans min-h-screen pb-20">
            <section className="bg-neutral text-neutral-content py-12 md:py-16 px-8">
                <div className="max-w-6xl mx-auto">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Events</h1>
                    <p className="text-lg text-neutral-content/90">
                        See what&apos;s coming up, and look back at what we&apos;ve done together.
                    </p>
                    <div className="w-24 h-2 bg-secondary rounded-full mt-6 hidden md:block" />
                </div>
            </section>

            <section className="max-w-6xl mx-auto px-4 md:px-8 py-10">
                <EventsTabs upcoming={upcoming.map(toEventCard)} past={past.map(toEventCard)} />
            </section>
        </main>
    );
}
