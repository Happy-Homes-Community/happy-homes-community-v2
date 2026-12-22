export type BlogPost = {
    id: string;
    title: string;
    slug: string;
    date: string;
    description: string;
    imageUrl: string;
    isPdf: boolean;
    pdfUrl?: string;
    content?: string;
};

export interface BlogDocument {
    title: string;
    slug: string;
    publishedAt: string;
    status: "published" | "draft";
    description: string;
    coverImage: string;
    isPdf: boolean;
    pdfUrl?: string;
    content: string;
}