import { getDocumentBySlug, getDocuments, getDocumentSlugs } from "outstatic/server";
import type { BlogDocument, BlogPost } from "@/app/types/blog";

const BLOG_FIELDS = [
    "description",
    "coverImage",
    "isPdf",
    "pdfUrl",
];

export async function getPublishedBlogPosts(): Promise<BlogPost[]> {
    const documents = await getDocuments("blog", [
        "title",
        "publishedAt",
        "status",
        "author",
        "slug",
        "content",
        ...BLOG_FIELDS,
    ]);

    return (documents as unknown as BlogDocument[])
        .filter((post) => post.status === "published")
        .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
        .map((post) => ({
            id: post.slug,
            title: post.title,
            slug: post.slug,
            date: new Date(post.publishedAt).toLocaleDateString("en-GB", {
                day: "numeric",
                month: "long",
                year: "numeric",
            }),
            description: post.description || "",
            imageUrl: post.coverImage || "",
            isPdf: Boolean(post.isPdf),
            pdfUrl: post.pdfUrl,
            content: post.content,
        }));
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
    const document = await getDocumentBySlug("blog", slug, [
        "title",
        "publishedAt",
        "status",
        "author",
        "slug",
        "content",
        ...BLOG_FIELDS,
    ]);

    if (!document || document.status !== "published") return null;

    const post = document as unknown as BlogDocument;
    return {
        id: post.slug,
        title: post.title,
        slug: post.slug,
        date: new Date(post.publishedAt).toLocaleDateString("en-GB", {
            day: "numeric",
            month: "long",
            year: "numeric",
        }),
        description: post.description || "",
        imageUrl: post.coverImage || "",
        isPdf: Boolean(post.isPdf),
        pdfUrl: post.pdfUrl,
        content: post.content,
    };
}

export function getBlogPostSlugs(): string[] {
    return getDocumentSlugs("blog");
}
