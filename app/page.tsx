import HeroCarousel from "@/app/components/HeroCarousel";
import { getCarouselImages } from "@/app/lib/carouselImages";
import { getPageData } from "@/app/lib/contentParser";
import type { LandingPageData } from "@/app/types/content";
import { getUpcomingEvents } from "@/app/lib/events";
import { getPublishedPartners } from "@/app/lib/partners";
import { getCarouselSlides, getMissionContent, getPublishedOffers } from "@/app/lib/homeContent";
import { eventsData, missionData, offersData, partnersData } from "@/app/data";
import OfferCard from "@/app/components/OfferCard";
import UpcomingEventCard from "@/app/components/UpcomingEventCard";
import PartnerLogos from "@/app/components/PartnerLogos";

export default async function Home() {
    // Slides come from the files in public/carousel/ (no hard-coded list)
    const fileCarouselImages = await getCarouselImages();
    const cmsCarouselImages = await getCarouselSlides();
    const carouselImages = cmsCarouselImages.length > 0 ? cmsCarouselImages : fileCarouselImages;
    const landing = await getPageData<LandingPageData>("pages", "landing", ["welcomeMessage"]);

    const contentParagraphs = landing?.content
        .trim()
        .split(/\n\s*\n/)
        .map((paragraph) => paragraph.trim())
        .filter(Boolean) ?? [];

    const heroHeadline = landing?.welcomeMessage || "Welcome to Happy Homes Community";
    const heroDescription = contentParagraphs[1]
        || "Empowering families with care, support, and community connection.";

    const cmsUpcomingEvents = await getUpcomingEvents(3);
    const upcomingEvents = cmsUpcomingEvents.length > 0
        ? cmsUpcomingEvents.map((event) => {
            const eventDate = new Date(event.eventDate);
            return {
                id: event.slug,
                month: eventDate.toLocaleString("en-GB", { month: "short" }),
                day: eventDate.toLocaleString("en-GB", { day: "2-digit" }),
                title: event.title,
                description: event.content.split("\n").find((line) => line.trim())?.replace(/^#+\s*/, "") || "",
                imageUrl: event.posterImage || "",
                link: event.externalLink || "#",
            };
        })
        : eventsData;

    const cmsMission = await getMissionContent();
    const mission = cmsMission
        ? {
            title: cmsMission.title,
            paragraphs: cmsMission.paragraphs,
            tagline: cmsMission.tagline,
        }
        : missionData;

    const cmsOffers = await getPublishedOffers();
    const offers = cmsOffers.length > 0
        ? cmsOffers.map((offer) => ({
            id: offer.slug,
            title: offer.title,
            description: offer.description,
            imageUrl: offer.image || "",
        }))
        : offersData;

    const cmsPartners = await getPublishedPartners();
    const partners = cmsPartners.length > 0
        ? cmsPartners.map((partner) => ({
            id: partner.slug,
            name: partner.title,
            logoUrl: partner.logoUrl,
            websiteUrl: partner.websiteUrl || "#",
        }))
        : partnersData;

    return (
        <div>
            <main className="min-h-screen bg-base-100 font-sans pb-16">
                {/* Hero Section */}
                <section className="relative w-full max-w-7xl mx-auto px-4 pt-6 pb-6">
                    <HeroCarousel
                        images={carouselImages}
                        headline={heroHeadline}
                        description={heroDescription}
                    />
                </section>

                {/* Mission Section */}
                <section className="max-w-4xl mx-auto px-4 py-20">
                    <div className="bg-white bg-opacity-50 rounded-3xl p-8 md:p-12 shadow-sm text-center">
                        <h2 className="text-3xl font-bold mb-6 text-primary">{mission.title}</h2>
                        <div className="max-w-3xl mx-auto space-y-4 text-lg leading-relaxed text-gray-700 mb-10">
                            {mission.paragraphs.map((paragraph, index) => (
                                <p key={index}>{paragraph}</p>
                            ))}
                        </div>

                        <p className="text-xl md:text-2xl font-bold text-primary">
                            {mission.tagline}
                        </p>
                    </div>
                </section>

                {/* What We Offer Section */}
                <section className="max-w-7xl mx-auto px-4 py-12 text-center">
                    <h2 className="text-3xl font-bold mb-10 text-primary">What We Offer</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {offers.map((offer) => (
                            <OfferCard key={offer.id} {...offer} />
                        ))}
                    </div>
                </section>

                {/* Upcoming Events Section */}
                <section className="max-w-7xl mx-auto px-4 py-16 text-center">
                    <h2 className="text-3xl font-bold mb-10 text-primary">Upcoming Events</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {upcomingEvents.map((event) => (
                            <UpcomingEventCard key={event.id} {...event} />
                        ))}
                    </div>
                </section>

                {/* Who we work with Section */}
                <PartnerLogos partners={partners} />

            </main>
        </div>
    );
}

export const revalidate = 60; // ISR: Revalidate every 60 seconds