import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PolicyPage from "@/app/components/PolicyPage";
import { getPolicyBySlug, getPolicySlugs } from "@/app/lib/policies";

interface PolicyRouteProps {
    params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
    return getPolicySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PolicyRouteProps): Promise<Metadata> {
    const { slug } = await params;
    const policy = await getPolicyBySlug(slug);

    if (!policy) return { title: "Policy | Happy Homes Community" };

    return {
        title: `${policy.title} | Happy Homes Community`,
        robots: policy.indexable
            ? { index: true, follow: true }
            : { index: false, follow: false },
    };
}

export default async function PolicyRoute({ params }: PolicyRouteProps) {
    const { slug } = await params;
    const policy = await getPolicyBySlug(slug);

    if (!policy) notFound();
    return <PolicyPage policy={policy} />;
}
