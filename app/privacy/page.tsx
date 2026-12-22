import type { Metadata } from "next";
import ReactMarkdown from "react-markdown";
import { getPolicyBySlug } from "@/app/lib/policies";

export async function generateMetadata(): Promise<Metadata> {
    const policy = await getPolicyBySlug("privacy");
    return {
        title: `${policy?.title || "Privacy Policy"} | Happy Homes Community`,
        robots: policy?.indexable
            ? { index: true, follow: true }
            : { index: false, follow: false },
    };
}

const lastUpdated = "28 November 2026";

export default async function PrivacyPolicyPage() {
    const cmsPolicy = await getPolicyBySlug("privacy");

    if (cmsPolicy) {
        return (
            <main className="bg-base-100 font-sans pb-16">
                <section className="bg-neutral text-neutral-content py-12 md:py-16 px-8">
                    <div className="max-w-4xl mx-auto">
                        <h1 className="text-4xl md:text-5xl font-bold mb-4">{cmsPolicy.title}</h1>
                        {cmsPolicy.lastUpdated && <p className="text-neutral-content/80">Last updated: {cmsPolicy.lastUpdated}</p>}
                        <div className="w-24 h-2 bg-secondary rounded-full mt-6 hidden md:block" />
                    </div>
                </section>
                <section className="max-w-4xl mx-auto px-4 md:px-8 py-10">
                    {cmsPolicy.reviewStatus && (
                        <div role="note" className="mb-8 rounded-xl border-2 border-primary bg-white p-4 font-bold text-primary">
                            {cmsPolicy.reviewStatus}
                        </div>
                    )}
                    <article className="prose prose-lg max-w-none bg-white rounded-3xl shadow-sm p-8 md:p-12 text-gray-800 prose-headings:text-primary prose-h2:text-2xl prose-h2:font-bold prose-h2:mt-10 prose-h2:mb-4 prose-a:text-primary">
                        <ReactMarkdown>{cmsPolicy.content}</ReactMarkdown>
                    </article>
                </section>
            </main>
        );
    }

    return (
        <main className="bg-base-100 font-sans pb-16">
            <section className="bg-neutral text-neutral-content py-12 md:py-16 px-8">
                <div className="max-w-4xl mx-auto">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Privacy Policy</h1>
                    <p className="text-neutral-content/80">Last updated: {lastUpdated}</p>
                    <div className="w-24 h-2 bg-secondary rounded-full mt-6 hidden md:block"></div>
                </div>
            </section>

            <section className="max-w-4xl mx-auto px-4 md:px-8 py-10">
                <div role="note" className="mb-8 rounded-xl border-2 border-primary bg-white p-4 font-bold text-primary">
                    LAST REVIEWED: TBD
                </div>

                <article className="prose prose-lg max-w-none bg-white rounded-3xl shadow-sm p-8 md:p-12 text-gray-800 prose-headings:text-primary prose-h2:text-2xl prose-h2:font-bold prose-h2:mt-10 prose-h2:mb-4 prose-a:text-primary">
                    <h2 className="text-2xl font-bold text-primary mt-10 mb-4">Who we are</h2>
                    <p>
                        Happy Homes Community (registered charity number 1215208) runs this website. We are the
                        &ldquo;data controller&rdquo; for any personal information described in this policy.
                    </p>
                    <p>
                        Contact us about privacy at{" "}
                        <a href="mailto:fozia@happyhomescommunity.org.uk">fozia@happyhomescommunity.org.uk</a>.
                    </p>

                    <h2 className="text-2xl font-bold text-primary mt-10 mb-4">What information we collect</h2>
                    <ul>
                        <li>
                            <strong>Emails you send us.</strong> Our website has no contact form. If you email us, we
                            receive your email address, your name and anything else you choose to tell us, such as your
                            phone number and preferred contact times.
                        </li>
                        <li>
                            <strong>Technical data.</strong> Like all websites, our hosting provider (Vercel) processes
                            your IP address and browser details in order to deliver pages to you and keep the site secure.
                        </li>
                        <li>
                            <strong>Photos and videos.</strong> We may publish photos from our events. Please email us if you would like a photo
                            to be removed.
                        </li>
                    </ul>

                    <h2 className="text-2xl font-bold text-primary mt-10 mb-4">Cookies</h2>
                    <p>
                        This website does <strong>not</strong> use cookies for analytics, advertising or tracking, so
                        there is no cookie banner.
                    </p>

                    <h2 className="text-2xl font-bold text-primary mt-10 mb-4">How we use your information</h2>
                    <ul>
                        <li>To reply to your enquiries and provide the support or services you ask about.</li>
                        <li>To organise events and volunteering.</li>
                        <li>To keep the website secure and working.</li>
                    </ul>
                    <p>
                        Our legal basis is our <em>legitimate interests</em> in responding to people who contact us and
                        running the charity, and, where relevant, your <em>consent</em> (for example, for photos).
                    </p>

                    <h2 className="text-2xl font-bold text-primary mt-10 mb-4">Who we share it with</h2>
                    <p>
                        We do not sell your data. We use a small number of service providers to run the website and our
                        email: Vercel (website hosting), GitHub (website content and administration) LCN (domain provider) and Google (email and workspace provider).
                        These providers process data only to provide their service to us.
                    </p>

                    <h2 className="text-2xl font-bold text-primary mt-10 mb-4">Links to other websites</h2>
                    <p>
                        Our site links to partner organisations and to our Facebook, Instagram and LinkedIn pages. Those
                        sites have their own privacy policies and we are not responsible for them.
                    </p>

                    <h2 className="text-2xl font-bold text-primary mt-10 mb-4">How long we keep it</h2>
                    <p>
                        We keep emails only as long as needed to deal with your enquiry and meet our charity record-keeping
                        duties.
                    </p>

                    <h2 className="text-2xl font-bold text-primary mt-10 mb-4">Your rights</h2>
                    <p>
                        Under UK GDPR you can ask to see the information we hold about you, have it corrected or deleted,
                        object to or restrict how we use it, and withdraw consent at any time. Email us using the address
                        above. If you are unhappy with how we handle your data, you can complain to the{" "}
                        <a href="https://ico.org.uk/make-a-complaint/" rel="noopener noreferrer">
                            Information Commissioner&rsquo;s Office
                        </a>.
                    </p>

                    <h2 className="text-2xl font-bold text-primary mt-10 mb-4">Changes to this policy</h2>
                    <p>We will update this page if our practices change and show the date at the top.</p>
                </article>
            </section>
        </main>
    );
}
