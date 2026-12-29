import {Offer} from "@/app/components/OfferCard";
import {EventItem} from "@/app/components/UpcomingEventCard";
import {Partner} from "@/app/components/PartnerLogos";

export const missionData = {
    title: "Our Mission",
    paragraphs: [
        "Happy Homes Community is a grassroots charity supporting women, girls and South Asian families to overcome barriers, improve wellbeing and feel included, valued and connected.",
        "Our mission is to promote social inclusion, confidence and independence: bringing people together, reducing isolation and building healthier, stronger and more inclusive communities.",
        "Creating safe, welcoming, and culturally sensitive spaces for people of all ages, we help individuals build confidence, form lasting friendships, and access new opportunities.",
    ],
    tagline: "By the community, with the community, and for the community.",
};

export const offersData: Offer[] = [
    {
        id: 'offer-1',
        title: 'Workshops & Training',
        description: 'Skills workshops, training and climate change awareness sessions, where we learn from one another.',
        imageUrl: '/images/meeting.jpg',
    },
    {
        id: 'offer-2',
        title: 'Wellbeing & Connection',
        description: 'Health and wellbeing sessions, sports and physical activities, group walks, social trips and community engagement.',
        imageUrl: '/images/community.jpg',
    },
    {
        id: 'offer-3',
        title: 'Advice & Advocacy',
        description: 'Tailored advice to help newcomers settle in, and a voice for socially excluded families in the wider community.',
        imageUrl: '/images/fozia-award.jpg',
    }
];

export const eventsData: EventItem[] = [
    {
        id: 'event-1',
        month: 'May',
        day: '11',
        title: "Women's Badminton (Fallback)",
        description: 'Empowering well-being and confidence through sport',
        imageUrl: '/posters/badminton-poster.jpg',
        link: '#'
    },
    {
        id: 'event-2',
        month: 'May',
        day: '13',
        title: "Tea with Sisters (Fallback)",
        description: 'Tea, snacks and conversations',
        imageUrl: '/posters/tea-with-sisters-poster.jpg',
        link: '#'
    },
    {
        id: 'event-3',
        month: 'May',
        day: '16',
        title: 'Picnic in the park (Fallback)',
        description: 'Brunch, walk in the park and sight seeing together',
        imageUrl: '/posters/picnic-poster.jpg',
        link: '#'
    }
];

export const partnersData: Partner[] = [
    {
        id: 'partner-1',
        name: "Wandsworth Council",
        logoUrl: "/logos/Wandsworth_Council_logo.png",
        websiteUrl: "https://www.wandsworth.gov.uk/",
    },
    {
        id: 'partner-2',
        name: "NHS",
        logoUrl: "/logos/National_Health_Service_logo.png",
        websiteUrl: "https://www.england.nhs.uk/",
    },
    {
        id: 'partner-3',
        name: "WCA",
        logoUrl: "/logos/WCA_logo.png",
        websiteUrl: "https://www.wandsworthcarealliance.org.uk/",
    },
];