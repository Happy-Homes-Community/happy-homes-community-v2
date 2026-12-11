import { getDocuments, getSingletonBySlug } from "outstatic/server";
import type { AboutPageData, TeamMemberPageData, WorkItemPageData } from "@/app/types/content";

const ABOUT_FIELDS = [
    "goalTitle",
    "goalImage",
    "goalParagraphOne",
    "goalParagraphTwo",
    "constitutionTitle",
    "constitutionImage",
    "constitutionDescription",
    "constitutionPointOne",
    "constitutionPointTwo",
    "constitutionPointThree",
    "constitutionPointFour",
    "workTitle",
    "workImage",
    "workDescription",
    "peopleTitle",
    "peopleImage",
    "peopleDescription",
    "ctaMessage",
    "ctaButtonText",
    "ctaLink",
];

export async function getAboutData(): Promise<AboutPageData | null> {
    const data = getSingletonBySlug("about", [
        "title",
        "publishedAt",
        "status",
        "author",
        "slug",
        "content",
        ...ABOUT_FIELDS,
    ]);

    if (!data || data.status !== "published") return null;
    return data as unknown as AboutPageData;
}

export async function getTeamMembers(): Promise<TeamMemberPageData[]> {
    const documents = await getDocuments("team", [
        "title",
        "publishedAt",
        "status",
        "author",
        "slug",
        "content",
        "role",
        "category",
        "emoji",
        "photo",
    ]);

    return (documents as unknown as TeamMemberPageData[])
        .filter((person) => person.status === "published")
        .sort((a, b) => a.title.localeCompare(b.title));
}

export async function getWorkItems(): Promise<WorkItemPageData[]> {
    const documents = await getDocuments("work", [
        "title",
        "publishedAt",
        "status",
        "author",
        "slug",
        "content",
        "icon",
        "image",
    ]);

    return (documents as unknown as WorkItemPageData[])
        .filter((item) => item.status === "published")
        .sort((a, b) => a.title.localeCompare(b.title));
}
