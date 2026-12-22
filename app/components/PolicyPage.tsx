import ReactMarkdown from "react-markdown";
import type { PolicyPageData } from "@/app/types/content";

interface PolicyPageProps {
    policy: PolicyPageData;
}

export default function PolicyPage({ policy }: PolicyPageProps) {
    return (
        <main className="bg-base-100 font-sans pb-16">
            <section className="bg-neutral text-neutral-content py-12 md:py-16 px-8">
                <div className="max-w-4xl mx-auto">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">{policy.title}</h1>
                    {policy.lastUpdated && (
                        <p className="text-neutral-content/80">Last updated: {policy.lastUpdated}</p>
                    )}
                    <div className="w-24 h-2 bg-secondary rounded-full mt-6 hidden md:block" />
                </div>
            </section>

            <section className="max-w-4xl mx-auto px-4 md:px-8 py-10">
                {policy.reviewStatus && (
                    <div role="note" className="mb-8 rounded-xl border-2 border-primary bg-white p-4 font-bold text-primary">
                        {policy.reviewStatus}
                    </div>
                )}

                <article className="prose prose-lg max-w-none bg-white rounded-3xl shadow-sm p-8 md:p-12 text-gray-800 prose-headings:text-primary prose-h2:text-2xl prose-h2:font-bold prose-h2:mt-10 prose-h2:mb-4 prose-a:text-primary">
                    <ReactMarkdown>{policy.content}</ReactMarkdown>
                </article>
            </section>
        </main>
    );
}
