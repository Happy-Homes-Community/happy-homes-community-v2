import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PolicyPage from "@/app/components/PolicyPage";
import { getPolicyBySlug } from "@/app/lib/policies";

// /privacy is a friendly alias for the CMS policy at /policies/privacy.
export async function generateMetadata(): Promise<Metadata> {
    const policy = await getPolicyBySlug("privacy");
    return {
        title: `${policy?.title || "Privacy Policy"} | Happy Homes Community`,
        robots: policy?.indexable
            ? { index: true, follow: true }
            : { index: false, follow: false },
    };
}

export default async function PrivacyPolicyPage() {
    const policy = await getPolicyBySlug("privacy");
    if (!policy) notFound();
    return <PolicyPage policy={policy} />;
}
