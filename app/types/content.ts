// Base interface - common to all pages
export interface BasePageData {
    title: string;
    publishedAt: string;
    status: 'published' | 'draft';
    author: {
        name: string;
        picture: string;
    };
    slug: string;
    content: string;
}


export interface LandingPageData extends BasePageData {
    welcomeMessage: string;
    heroImage?: string;
}

export interface AboutPageData extends BasePageData {
    goalTitle: string;
    goalImage?: string;
    goalParagraphOne: string;
    goalParagraphTwo: string;
    constitutionTitle: string;
    constitutionImage?: string;
    constitutionDescription: string;
    constitutionPointOne: string;
    constitutionPointTwo: string;
    constitutionPointThree: string;
    constitutionPointFour: string;
    workTitle: string;
    workImage?: string;
    workDescription: string;
    peopleTitle: string;
    peopleImage?: string;
    peopleDescription: string;
    ctaMessage: string;
    ctaButtonText: string;
    ctaLink: string;
}

export interface TeamMemberPageData extends BasePageData {
    role: string;
    category: "leadership" | "volunteer";
    emoji?: string;
    photo?: string;
}

export interface WorkItemPageData extends BasePageData {
    icon?: string;
    image?: string;
}

export interface EventPageData extends BasePageData {
    eventDate: string;
    location?: string;
    posterImage?: string;
    externalLink?: string;
}

export interface PartnerPageData extends BasePageData {
    logoUrl: string;
    websiteUrl?: string;
}

export interface PolicyPageData extends BasePageData {
    lastUpdated: string;
    reviewStatus?: string;
    indexable?: boolean;
}


// Union type for type safety
export type PageData = LandingPageData | AboutPageData | EventPageData | PartnerPageData | PolicyPageData;