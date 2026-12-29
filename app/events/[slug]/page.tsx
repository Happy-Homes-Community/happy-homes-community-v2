import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ReactMarkdown from "react-markdown";
import { ArrowLeft, Calendar, Clock, MapPin, Repeat } from "lucide-react";
import { getEventBySlug, getEventSlugs, lastOccurrence, nextOccurrence } from "@/app/lib/events";
import { formatLongDate, recurrenceLabel } from "@/app/lib/eventFormat";

// "Next date" for recurring events depends on today, so refresh hourly.
export const revalidate = 3600;

interface EventRouteProps {
    params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
    return (await getEventSlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: EventRouteProps): Promise<Metadata> {
    const { slug } = await params;
    const event = await getEventBySlug(slug);
    if (!event) return { title: "Events | Happy Homes Community" };
    return {
        title: `${event.title} | Happy Homes Community`,
        description: event.description || undefined,
    };
}

export default async function EventPage({ params }: EventRouteProps) {
    const { slug } = await params;
    const event = await getEventBySlug(slug);
    if (!event) notFound();

    // Next date (or the only date). Null once a one-off has passed or a series has ended.
    const occurrence = nextOccurrence(event);
    const repeats = occurrence ? recurrenceLabel(occurrence.recurrence, occurrence.date, occurrence.weekdays) : "";

    // Structured data so search engines can show this as an event. Recurring events are
    // described by their next date, as Google expects one entry per occurrence.
    const dataDate = (occurrence ?? lastOccurrence(event))?.date ?? event.eventDate?.slice(0, 10);
    const siteUrl = "https://www.happyhomescommunity.org.uk";
    const structuredData = {
        "@context": "https://schema.org",
        "@type": "Event",
        name: event.title,
        startDate: dataDate,
        eventStatus: "https://schema.org/EventScheduled",
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        ...(event.description && { description: event.description }),
        ...(event.posterImage && { image: [new URL(event.posterImage, siteUrl).toString()] }),
        ...(event.location && { location: { "@type": "Place", name: event.location, address: event.location } }),
        organizer: { "@type": "Organization", name: "Happy Homes Community", url: siteUrl },
        url: `${siteUrl}/events/${event.slug}`,
    };

    return (
        <main className="bg-base-100 font-sans min-h-screen pb-20">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
            />
            <section className="bg-neutral text-neutral-content py-12 md:py-16 px-8">
                <div className="max-w-4xl mx-auto">
                    <Link href="/" className="inline-flex items-center gap-2 text-sm text-neutral-content/80 hover:text-secondary mb-6">
                        <ArrowLeft size={16} /> Back to home
                    </Link>
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">{event.title}</h1>
                    {event.description && <p className="text-lg text-neutral-content/90">{event.description}</p>}
                    <div className="w-24 h-2 bg-secondary rounded-full mt-6 hidden md:block" />
                </div>
            </section>

            <section className="max-w-4xl mx-auto px-4 md:px-8 py-10 space-y-8">
                <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-neutral/5 flex flex-col gap-3 text-gray-700">
                    <p className="flex items-center gap-3">
                        <Calendar size={20} className="text-primary shrink-0" />
                        {occurrence
                            ? <span>{repeats ? "Next: " : ""}{formatLongDate(occurrence.date)}</span>
                            : <span>This event has finished.</span>}
                    </p>
                    {repeats && (
                        <p className="flex items-center gap-3">
                            <Repeat size={20} className="text-primary shrink-0" /> {repeats}
                        </p>
                    )}
                    {event.eventTime && (
                        <p className="flex items-center gap-3">
                            <Clock size={20} className="text-primary shrink-0" /> {event.eventTime}
                        </p>
                    )}
                    {event.location && (
                        <p className="flex items-center gap-3">
                            <MapPin size={20} className="text-primary shrink-0" /> {event.location}
                        </p>
                    )}
                </div>

                <div className="bg-white rounded-3xl p-6 md:p-12 shadow-sm border border-neutral/5 md:flex md:gap-10">
                    {event.posterImage && (
                        <img
                            src={event.posterImage}
                            alt={`${event.title} poster`}
                            className="w-full md:w-72 shrink-0 rounded-2xl object-cover mb-8 md:mb-0 self-start"
                        />
                    )}
                    <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed prose-a:text-primary">
                        <ReactMarkdown>{event.content || ""}</ReactMarkdown>
                        {event.externalLink && (
                            <p>
                                <a href={event.externalLink} target="_blank" rel="noopener noreferrer" className="btn btn-primary text-white no-underline">
                                    More information
                                </a>
                            </p>
                        )}
                    </div>
                </div>
            </section>
        </main>
    );
}
