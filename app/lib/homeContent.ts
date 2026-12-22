import { getDocuments, getSingletonBySlug } from "outstatic/server";
import type {
    CarouselSlidePageData,
    OfferPageData,
    SiteSettingsPageData,
} from "@/app/types/content";

export async function getMissionContent(): Promise<{ title: string; paragraphs: string[]; tagline: string } | null> {
    const mission = getSingletonBySlug("our-mission", [
        "title",
        "publishedAt",
        "status",
        "author",
        "slug",
        "content",
    ]);

    if (!mission || mission.status !== "published") return null;

    const paragraphs = mission.content
        .split(/\n\s*\n/)
        .map((paragraph) => paragraph.trim())
        .filter(Boolean);

    const tagline = paragraphs.find((paragraph) => paragraph.startsWith("**"))
        ?.replace(/\*\*/g, "")
        || "";

    return {
        title: mission.title,
        paragraphs: paragraphs.filter((paragraph) => !paragraph.startsWith("**")),
        tagline,
    };
}

export async function getCarouselSlides() {
    const documents = await getDocuments("carousel-slides", [
        "title",
        "publishedAt",
        "status",
        "author",
        "slug",
        "content",
        "image",
        "alt",
        "order",
        "active",
    ]);

    return (documents as unknown as CarouselSlidePageData[])
        .filter((slide) => slide.status === "published" && slide.active !== false && slide.image)
        .sort((a, b) => (a.order ?? 999) - (b.order ?? 999))
        .map((slide) => ({
            src: slide.image,
            alt: slide.alt || slide.title,
        }));
}

export async function getPublishedOffers(): Promise<OfferPageData[]> {
    const documents = await getDocuments("offers", [
        "title",
        "publishedAt",
        "status",
        "author",
        "slug",
        "content",
        "description",
        "image",
    ]);

    return (documents as unknown as OfferPageData[])
        .filter((offer) => offer.status === "published")
        .sort((a, b) => a.title.localeCompare(b.title));
}

export async function getSiteSettings(): Promise<SiteSettingsPageData | null> {
    const settings = getSingletonBySlug("site-settings", [
        "title",
        "publishedAt",
        "status",
        "author",
        "slug",
        "content",
        "contactName",
        "contactEmail",
        "charityNumber",
        "footerDescription",
        "facebookUrl",
        "instagramUrl",
        "linkedinUrl",
    ]);

    if (!settings || settings.status !== "published") return null;
    return settings as unknown as SiteSettingsPageData;
}
