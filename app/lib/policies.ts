import { getDocumentBySlug, getDocumentSlugs } from "outstatic/server";
import type { PolicyPageData } from "@/app/types/content";

const POLICY_FIELDS = ["lastUpdated", "reviewStatus", "indexable"];

export async function getPolicyBySlug(slug: string): Promise<PolicyPageData | null> {
    const document = await getDocumentBySlug("policies", slug, [
        "title",
        "publishedAt",
        "status",
        "author",
        "slug",
        "content",
        ...POLICY_FIELDS,
    ]);

    if (!document || document.status !== "published") return null;
    return document as unknown as PolicyPageData;
}

export function getPolicySlugs(): string[] {
    return getDocumentSlugs("policies");
}
