import { CareerPath } from '../types';

export const CAREER_PATHS: CareerPath[] = [
    {
        id: 'software-development',
        slug: 'software-development',
        persona: 'CODE CREATOR',
        title: 'Software Development',
        description: 'Turn ideas into apps, websites, and tools people use every day.',
        color: 'lavender',
        tag: '</>',
        rotation: '-rotate-[1deg]',
        icon: <span className="font-mono text-base font-bold">&lt;/&gt;</span>,
    },
    {
        id: 'mobile-development',
        slug: 'mobile-development',
        persona: 'POCKET BUILDER',
        title: 'Mobile Development',
        description: "Make the apps that live in everyone's pocket.",
        color: 'peach',
        tag: 'Aa',
        rotation: 'rotate-[1.5deg]',
        icon: (
            <svg
                className="h-6 w-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
            >
                <rect x="5" y="2" width="14" height="20" rx="3" />
                <line x1="12" y1="18" x2="12.01" y2="18" strokeWidth="3" />
            </svg>
        ),
    },
    {
        id: 'cybersecurity',
        slug: 'cybersecurity',
        persona: 'PUZZLE GUARDIAN',
        title: 'Cybersecurity',
        description: 'Protect people and systems from digital threats.',
        color: 'mint',
        tag: '#',
        rotation: '-rotate-[1deg]',
        icon: (
            <svg
                className="h-6 w-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
            >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <path d="M9 12l2 2 4-4" />
            </svg>
        ),
    },
    {
        id: 'data-and-ai',
        slug: 'data-and-ai',
        persona: 'DATA EXPLORER',
        title: 'Data and AI',
        description: 'Find stories hidden in numbers and teach machines to learn.',
        color: 'butter',
        tag: '%',
        rotation: 'rotate-[1deg]',
        icon: (
            <svg
                className="h-6 w-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
            >
                <path d="M12 4.5a3 3 0 0 0-3-2.5 3 3 0 0 0-3 3 3 3 0 0 0-2 2.8 3 3 0 0 0 .5 3.2 3 3 0 0 0-.5 3 3 3 0 0 0 2 3 3 3 0 0 0 3 3 3 3 0 0 0 3-2.5" />
                <path d="M12 6h3.5a1.5 1.5 0 0 1 1.5 1.5" />
                <circle cx="18.5" cy="7.5" r="1.5" fill="currentColor" />
                <path d="M12 12h5" />
                <circle cx="18.5" cy="12" r="1.5" fill="currentColor" />
                <path d="M12 18h3.5a1.5 1.5 0 0 0 1.5-1.5" />
                <circle cx="18.5" cy="16.5" r="1.5" fill="currentColor" />
                <line x1="12" y1="4.5" x2="12" y2="19.5" />
            </svg>
        ),
    },
    {
        id: 'cloud-and-networking',
        slug: 'cloud-and-networking',
        persona: 'SKY CONNECTOR',
        title: 'Cloud and Networking',
        description: "Keep the internet's invisible highways running smoothly.",
        color: 'lavender',
        tag: 'IP',
        rotation: 'rotate-[1deg]',
        icon: (
            <svg
                className="h-6 w-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
            >
                <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
            </svg>
        ),
    },
    {
        id: 'ui-ux-design',
        slug: 'ui-ux-design',
        persona: 'DESIGN THINKER',
        title: 'UI/UX Design',
        description: 'Shape how apps look, feel, and make people smile.',
        color: 'peach',
        tag: 'Aa',
        rotation: '-rotate-[1.5deg]',
        icon: (
            <svg
                className="h-6 w-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
            >
                <path d="M12 19l7-7 3 3-7 7-3-3z" />
                <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
                <path d="M2 2l7.586 7.586" />
                <circle cx="11" cy="11" r="2" />
            </svg>
        ),
    },
    {
        id: 'quality-assurance',
        slug: 'quality-assurance',
        persona: 'BUG DETECTIVE',
        title: 'Quality Assurance',
        description: 'Make sure software works before it reaches real people.',
        color: 'mint',
        tag: 'QA',
        rotation: 'rotate-[1deg]',
        icon: (
            <svg
                className="h-6 w-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
            >
                <rect width="8" height="14" x="8" y="6" rx="4" />
                <path d="m19 7-3 2" />
                <path d="m5 7 3 2" />
                <path d="m19 19-3-2" />
                <path d="m5 19 3-2" />
                <path d="M20 13h-4" />
                <path d="M4 13h4" />
                <path d="m10 4 1 2" />
                <path d="m14 4-1 2" />
            </svg>
        ),
    },
    {
        id: 'it-support',
        slug: 'it-support',
        persona: 'FRIENDLY FIXER',
        title: 'IT Support',
        description: 'Help people get unstuck and keep their tech happy.',
        color: 'butter',
        tag: 'SOS',
        rotation: '-rotate-[1deg]',
        icon: (
            <svg
                className="h-6 w-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
            >
                <path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3" />
            </svg>
        ),
    },
];

export const CAREER_COLOR_CLASSES: Record<string, string> = {
    lavender: 'bg-lavender',
    peach: 'bg-peach',
    mint: 'bg-mint',
    butter: 'bg-butter',
};

export function getCareerById(id: string): CareerPath | undefined {
    return CAREER_PATHS.find((career) => career.id === id);
}

