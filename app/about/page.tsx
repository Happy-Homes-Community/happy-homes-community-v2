import React from 'react';
import Link from 'next/link';
import { CheckCircle2, Heart } from 'lucide-react';

// --- About Page Data ---
const aboutContent = {
    goal: {
        title: "Our Goal",
        paragraphs: [
            "At Happy Homes Community, we provide families with the tools, resources, and training needed to build strong, resilient homes. Through community support and advocacy, we aim to create a space where every family can feel safe and empowered.",
            "Our goals include fostering independence, enhancing well-being, and promoting a sense of belonging among families facing adversity. We aim to do this through workshops and forums raising awareness about socioeconomic challenges and local services available to tackle them."
        ]
    },
    constitution: {
        title: "Our Constitution",
        description: "Our constitution defines our purpose, structure, and commitment to transparency and inclusion.",
        points: [
            "Promote the welfare of families in need",
            "Provide inclusive educational programs",
            "Ensure accessible, non-discriminatory services",
            "Maintain transparent governance and funding"
        ]
    },
    work: {
        title: "Our Work",
        description: "We provide practical, emotional, and advocacy support to families through diverse programs:",
        programs: [
            { label: "Climate Change Awareness", icon: "🌲", image: "" },
            { label: "Health and Wellbeing", icon: "🧠", image: "" },
            { label: "Sports Activities", icon: "🏅", image: "" },
            { label: "Community Advocacy", icon: "🏡", image: "" },
            { label: "Equality & Diversity", icon: "☮️", image: "" },
            { label: "Cultural Inclusion", icon: "👥", image: "" },
            { label: "Signposting Local Services", icon: "🧭", image: "" },
        ]
    },
    people: {
        title: "Our People",
        description: "Meet the committed team behind Happy Homes. From leadership to volunteers, every person matters.",
        leadership: [
            { role: "Chairperson", name: "Fozia Riaz", emoji: "🧕", photo: "" },
            { role: "Trustee", name: "Amtul Bari", emoji: "👩‍⚕️", photo: "" },
            { role: "Trustee", name: "Asma Shahid", emoji: "👩‍🏫" },
        ],
        volunteers: {
            role: "Volunteer Team",
            names: ["Hina Hanif", "Saira Dawood", "Mahid Gondal", "Qasid Gondal"],
            emoji: "🧑‍💻"
        },
        cta: {
            message: "Interested in joining our team and making a difference?",
            buttonText: "Contact Us",
            href: "/contact"
        }
    }
};

export default async function AboutPage() {
    const { getAboutData, getTeamMembers, getWorkItems } = await import("@/app/lib/about");
    const [cmsAbout, cmsTeam, cmsWork] = await Promise.all([
        getAboutData(),
        getTeamMembers(),
        getWorkItems(),
    ]);

    const content = {
        goal: {
            title: cmsAbout?.goalTitle || aboutContent.goal.title,
            image: cmsAbout?.goalImage || "",
            paragraphs: cmsAbout
                ? [cmsAbout.goalParagraphOne, cmsAbout.goalParagraphTwo].filter(Boolean)
                : aboutContent.goal.paragraphs,
        },
        constitution: {
            title: cmsAbout?.constitutionTitle || aboutContent.constitution.title,
            image: cmsAbout?.constitutionImage || "",
            description: cmsAbout?.constitutionDescription || aboutContent.constitution.description,
            points: cmsAbout
                ? [
                    cmsAbout.constitutionPointOne,
                    cmsAbout.constitutionPointTwo,
                    cmsAbout.constitutionPointThree,
                    cmsAbout.constitutionPointFour,
                ].filter(Boolean)
                : aboutContent.constitution.points,
        },
        work: {
            title: cmsAbout?.workTitle || aboutContent.work.title,
            image: cmsAbout?.workImage || "",
            description: cmsAbout?.workDescription || aboutContent.work.description,
            programs: cmsWork.length > 0
                ? cmsWork.map((item) => ({ label: item.title, icon: item.icon || "", image: item.image || "" }))
                : aboutContent.work.programs,
        },
        people: {
            title: cmsAbout?.peopleTitle || aboutContent.people.title,
            image: cmsAbout?.peopleImage || "",
            description: cmsAbout?.peopleDescription || aboutContent.people.description,
            leadership: cmsTeam.filter((person) => person.category === "leadership").map((person) => ({
                role: person.role,
                name: person.title,
                emoji: person.emoji || "",
                photo: person.photo,
            })).length > 0
                ? cmsTeam.filter((person) => person.category === "leadership").map((person) => ({
                    role: person.role,
                    name: person.title,
                    emoji: person.emoji || "",
                    photo: person.photo,
                }))
                : aboutContent.people.leadership,
            volunteers: cmsTeam.filter((person) => person.category === "volunteer").length > 0
                ? {
                    role: "Volunteer Team",
                    names: cmsTeam.filter((person) => person.category === "volunteer").map((person) => person.title),
                    emoji: cmsTeam.find((person) => person.category === "volunteer")?.emoji || "🧑‍💻",
                }
                : aboutContent.people.volunteers,
            cta: {
                message: cmsAbout?.ctaMessage || aboutContent.people.cta.message,
                buttonText: cmsAbout?.ctaButtonText || aboutContent.people.cta.buttonText,
                href: cmsAbout?.ctaLink || aboutContent.people.cta.href,
            },
        },
    };

    return (
    <main className="bg-base-100 font-sans">

        {/* 1. Hero Section */}
        <section className="bg-neutral text-neutral-content py-20 px-8">
            <div className="max-w-7xl mx-auto text-center md:text-left">
                <h1 className="text-4xl md:text-6xl font-bold mb-4">About Us</h1>
                <div className="w-24 h-2 bg-secondary rounded-full hidden md:block"></div>
            </div>
        </section>

        {/* 2. Our Goal Section */}
        <section className="max-w-7xl mx-auto px-8 py-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                    <h2 className="text-3xl font-bold text-primary mb-6">{content.goal.title}</h2>
                    {content.goal.paragraphs.map((p, i) => (
                        <p key={i} className="text-lg text-gray-700 leading-relaxed mb-4">
                            {p}
                        </p>
                    ))}
                </div>
                <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl border border-neutral/10 bg-neutral/5">
                    {content.goal.image ? (
                        <img src={content.goal.image} alt="Our goal" className="h-full w-full object-cover" />
                    ) : (
                        <div className="h-full flex items-center justify-center"><Heart className="w-32 h-32 text-secondary opacity-40" /></div>
                    )}
                </div>
            </div>
        </section>

        {/* 3. Our Constitution Section */}
        <section className="bg-white py-16">
            <div className="max-w-7xl mx-auto px-8 text-center">
                <h2 className="text-3xl font-bold text-primary mb-4">{content.constitution.title}</h2>
                <p className="text-gray-600 mb-8 max-w-2xl mx-auto">{content.constitution.description}</p>

                {content.constitution.image && (
                    <div className="mx-auto mb-8 aspect-[16/5] w-full max-w-4xl overflow-hidden rounded-2xl bg-base-100">
                        <img src={content.constitution.image} alt="Our constitution" className="h-full w-full object-cover" />
                    </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {content.constitution.points.map((point, index) => (
                        <div key={index} className="flex flex-col items-center p-6 bg-base-100 rounded-2xl shadow-sm border-b-4 border-secondary">
                            <CheckCircle2 className="text-secondary w-8 h-8 mb-4" />
                            <p className="font-bold text-gray-800">{point}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* 4. Our Work Section */}
        <section className="max-w-7xl mx-auto px-8 py-16">
            <h2 className="text-3xl font-bold text-primary mb-4 text-center">{content.work.title}</h2>
            <p className="text-gray-600 mb-8 text-center max-w-2xl mx-auto">{content.work.description}</p>

            {content.work.image && (
                <div className="mx-auto mb-10 aspect-[16/6] w-full max-w-5xl overflow-hidden rounded-2xl bg-white">
                    <img src={content.work.image} alt="Our work" className="h-full w-full object-cover" />
                </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {content.work.programs.map((program, index) => (
                    <div key={index} className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-neutral/5 overflow-hidden flex flex-col items-center text-center">
                        {program.image ? (
                            <div className="aspect-[16/10] w-full overflow-hidden">
                                <img src={program.image} alt={program.label} className="h-full w-full object-cover" />
                            </div>
                        ) : null}
                        <div className="p-5">
                            {program.icon && <span className="text-4xl mb-3 block">{program.icon}</span>}
                            <h3 className="font-bold text-gray-800">{program.label}</h3>
                        </div>
                    </div>
                ))}
            </div>
        </section>

        {/* 5. Our People Section */}
        {/* FIX 2: Removed bg-neutral/5 so this blends perfectly with the cream bg-base-100! */}
        <section className="py-16 px-8">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-primary mb-4">{content.people.title}</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">{content.people.description}</p>
                </div>

                {content.people.image && (
                    <div className="mx-auto mb-10 aspect-[16/6] w-full max-w-5xl overflow-hidden rounded-2xl bg-white">
                        <img src={content.people.image} alt="Our people" className="h-full w-full object-cover" />
                    </div>
                )}

                {/* Leadership Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                    {content.people.leadership.map((person, index) => (
                        <div key={index} className="bg-white rounded-3xl p-8 text-center shadow-sm border border-black/5">
                            <div className="text-5xl mb-4 bg-base-100 w-20 h-20 flex items-center justify-center rounded-full mx-auto overflow-hidden">
                                {person.photo ? (
                                    <img src={person.photo} alt={person.name} className="w-full h-full object-cover" />
                                ) : person.emoji}
                            </div>
                            <h3 className="text-xl font-bold text-gray-900">{person.name}</h3>
                            <p className="text-secondary font-bold uppercase tracking-wider text-xs">{person.role}</p>
                        </div>
                    ))}
                </div>

                {/* Volunteer Bar */}
                <div className="bg-white rounded-3xl p-8 flex flex-col md:flex-row items-center gap-6 shadow-sm border-l-8 border-secondary mb-10">
                    <div className="text-5xl">{content.people.volunteers.emoji}</div>
                    <div className="text-center md:text-left">
                        <h3 className="text-xl font-bold text-gray-900">{content.people.volunteers.role}</h3>
                        <p className="text-gray-600 mt-1">
                            {content.people.volunteers.names.join(", ")}
                        </p>
                    </div>
                </div>

                {/* Join the Team CTA */}
                <div className="text-center bg-white/50 backdrop-blur-sm border border-neutral/10 rounded-2xl py-6 px-4 max-w-2xl mx-auto">
                    <p className="text-gray-700 text-lg">
                        {content.people.cta.message}{" "}
                        <Link
                            href={content.people.cta.href}
                            className="text-primary font-bold hover:text-secondary underline decoration-2 underline-offset-4 transition-colors"
                        >
                            {content.people.cta.buttonText}
                        </Link>
                    </p>
                </div>

            </div>
        </section>

    </main>
);
}