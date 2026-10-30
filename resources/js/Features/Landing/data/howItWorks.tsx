import { ReactNode } from 'react';

export interface StepItem {
    step: string;
    title: string;
    description: string;
    badgeColor: 'butter' | 'mint' | 'peach';
    note: string;
    icon: ReactNode;
}

export const HOW_IT_WORKS_STEPS: StepItem[] = [
    {
        step: '01',
        title: 'Take the Quiz',
        description: 'Answer questions about what you enjoy and how you like to work.',
        badgeColor: 'butter',
        note: '↳ ~3 minutes',
        icon: (
            <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
            >
                <line x1="8" y1="6" x2="21" y2="6" />
                <line x1="8" y1="12" x2="21" y2="12" />
                <line x1="8" y1="18" x2="21" y2="18" />
                <line x1="3" y1="6" x2="3.01" y2="6" />
                <line x1="3" y1="12" x2="3.01" y2="12" />
                <line x1="3" y1="18" x2="3.01" y2="18" />
            </svg>
        ),
    },
    {
        step: '02',
        title: 'Discover Your Matches',
        description: 'See which technology careers align with your interests.',
        badgeColor: 'mint',
        note: '↳ top 3 picks',
        icon: (
            <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
            >
                <circle cx="12" cy="12" r="10" />
                <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" fill="currentColor" fillOpacity="0.2" />
            </svg>
        ),
    },
    {
        step: '03',
        title: 'Explore Your Future',
        description: 'Learn about responsibilities, useful skills, and beginner projects.',
        badgeColor: 'peach',
        note: '↳ no pressure!',
        icon: (
            <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
            >
                <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
                <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
                <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
                <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
            </svg>
        ),
    },
];

export const BADGE_COLOR_CLASSES = {
    butter: 'bg-butter',
    mint: 'bg-mint',
    peach: 'bg-peach',
};

