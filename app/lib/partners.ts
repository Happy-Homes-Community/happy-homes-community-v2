import { getDocuments } from "outstatic/server";
import type { PartnerPageData } from "@/app/types/content";

export async function getPublishedPartners(): Promise<PartnerPageData[]> {
    const documents = await getDocuments("partners", [
        "title",
        "publishedAt",
        "status",
        "author",
        "slug",
        "content",
        "logoUrl",
        "websiteUrl",
    ]);

    return (documents as unknown as PartnerPageData[])
        .filter((partner) => partner.status === "published" && partner.logoUrl)
        .sort((a, b) => a.title.localeCompare(b.title));
}
