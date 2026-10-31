import { QuizQuestion } from '../types';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
    // =========================================================================
    // DIMENSION 1: Problem Solving (Questions 1 - 3)
    // Explores natural instincts when faced with challenges, puzzles, and bugs
    // =========================================================================
    {
        id: 'q1',
        number: 1,
        dimension: 'Problem Solving',
        question: 'When an app or game suddenly freezes, what do you think first?',
        description: 'Think about what catches your attention first when tech misbehaves.',
        options: [
            {
                id: 'q1_a',
                letter: 'A',
                text: 'Dig into what broke and fix the code',
                badgeColor: 'lavender',
                scores: {
                    'software-development': 3,
                    'quality-assurance': 2,
                },
            },
            {
                id: 'q1_b',
                letter: 'B',
                text: 'Redesign the screen to make it clean and simple',
                badgeColor: 'mint',
                scores: {
                    'ui-ux-design': 3,
                    'mobile-development': 2,
                },
            },
            {
                id: 'q1_c',
                letter: 'C',
                text: 'Check if passwords or private data got leaked',
                badgeColor: 'butter',
                scores: {
                    cybersecurity: 3,
                    'cloud-and-networking': 2,
                },
            },
            {
                id: 'q1_d',
                letter: 'D',
                text: 'Help the frustrated user step-by-step get unstuck',
                badgeColor: 'peach',
                scores: {
                    'it-support': 3,
                    'quality-assurance': 2,
                },
            },
        ],
    },
    {
        id: 'q2',
        number: 2,
        dimension: 'Problem Solving',
        question: 'What kind of challenge sounds most fun to solve?',
        description: 'Pick the activity you would enjoy doing just for the satisfaction of it.',
        options: [
            {
                id: 'q2_a',
                letter: 'A',
                text: 'Spotting hidden patterns in charts and numbers',
                badgeColor: 'lavender',
                scores: {
                    'data-and-ai': 3,
                    'quality-assurance': 2,
                },
            },
            {
                id: 'q2_b',
                letter: 'B',
                text: 'Clicking weird buttons on purpose to find bugs',
                badgeColor: 'mint',
                scores: {
                    'quality-assurance': 3,
                    cybersecurity: 2,
                },
            },
            {
                id: 'q2_c',
                letter: 'C',
                text: 'Fixing slow Wi-Fi to make connections super fast',
                badgeColor: 'butter',
                scores: {
                    'cloud-and-networking': 3,
                    'it-support': 2,
                },
            },
            {
                id: 'q2_d',
                letter: 'D',
                text: 'Making phone swipes and taps feel silky-smooth',
                badgeColor: 'peach',
                scores: {
                    'mobile-development': 3,
                    'ui-ux-design': 2,
                },
            },
        ],
    },
    {
        id: 'q3',
        number: 3,
        dimension: 'Problem Solving',
        question: 'When starting a big project, what is your first instinct?',
        description: 'Choose the starting point that feels most natural to you.',
        options: [
            {
                id: 'q3_a',
                letter: 'A',
                text: 'Breaking the goal into neat, connectable blocks',
                badgeColor: 'lavender',
                scores: {
                    'software-development': 3,
                    'cloud-and-networking': 2,
                },
            },
            {
                id: 'q3_b',
                letter: 'B',
                text: 'Sketching how the final design should look',
                badgeColor: 'mint',
                scores: {
                    'ui-ux-design': 3,
                    'mobile-development': 2,
                },
            },
            {
                id: 'q3_c',
                letter: 'C',
                text: 'Spotting security risks before anyone starts',
                badgeColor: 'butter',
                scores: {
                    cybersecurity: 3,
                    'quality-assurance': 2,
                },
            },
            {
                id: 'q3_d',
                letter: 'D',
                text: 'Making sure everyone’s equipment and setup works',
                badgeColor: 'peach',
                scores: {
                    'it-support': 3,
                    'cloud-and-networking': 2,
                },
            },
        ],
    },

    // =========================================================================
    // DIMENSION 2: Tangible Creation (Questions 4 - 6)
    // Explores what students feel proudest creating and experimenting with
    // =========================================================================
    {
        id: 'q4',
        number: 4,
        dimension: 'Tangible Creation',
        question: 'At a weekend tech event, what would you love to build?',
        description: 'Think about what you would be proudest to show on your phone or laptop.',
        options: [
            {
                id: 'q4_a',
                letter: 'A',
                text: 'A social website where students post and chat',
                badgeColor: 'lavender',
                scores: {
                    'software-development': 3,
                    'data-and-ai': 2,
                },
            },
            {
                id: 'q4_b',
                letter: 'B',
                text: 'A smartphone app with camera filters and alerts',
                badgeColor: 'mint',
                scores: {
                    'mobile-development': 3,
                    'ui-ux-design': 2,
                },
            },
            {
                id: 'q4_c',
                letter: 'C',
                text: 'A smart bot that recommends movies or music',
                badgeColor: 'butter',
                scores: {
                    'data-and-ai': 3,
                    'software-development': 2,
                },
            },
            {
                id: 'q4_d',
                letter: 'D',
                text: 'A server setup so a school portal never crashes',
                badgeColor: 'peach',
                scores: {
                    'cloud-and-networking': 3,
                    cybersecurity: 2,
                },
            },
        ],
    },
    {
        id: 'q5',
        number: 5,
        dimension: 'Tangible Creation',
        question: 'Which project would feel coolest to show your friends?',
        description: 'Imagine pointing to something and saying, "Look at what I made!"',
        options: [
            {
                id: 'q5_a',
                letter: 'A',
                text: 'A gorgeous app design that looks like Spotify',
                badgeColor: 'lavender',
                scores: {
                    'ui-ux-design': 3,
                    'mobile-development': 2,
                },
            },
            {
                id: 'q5_b',
                letter: 'B',
                text: 'A private home server streaming movies and photos',
                badgeColor: 'mint',
                scores: {
                    'cloud-and-networking': 3,
                    'it-support': 2,
                },
            },
            {
                id: 'q5_c',
                letter: 'C',
                text: 'Catching a sneaky scam before anyone got tricked',
                badgeColor: 'butter',
                scores: {
                    cybersecurity: 3,
                    'it-support': 2,
                },
            },
            {
                id: 'q5_d',
                letter: 'D',
                text: 'Catching a game-crashing bug before launch',
                badgeColor: 'peach',
                scores: {
                    'quality-assurance': 3,
                    'software-development': 2,
                },
            },
        ],
    },
    {
        id: 'q6',
        number: 6,
        dimension: 'Tangible Creation',
        question: 'With a table full of gadgets and tools, what do you try first?',
        description: 'Pick the hands-on project that sounds most exciting right now.',
        options: [
            {
                id: 'q6_a',
                letter: 'A',
                text: 'Testing a mini game you coded on a real phone',
                badgeColor: 'lavender',
                scores: {
                    'mobile-development': 3,
                    'software-development': 2,
                },
            },
            {
                id: 'q6_b',
                letter: 'B',
                text: 'Opening up a slow laptop to upgrade parts',
                badgeColor: 'mint',
                scores: {
                    'it-support': 3,
                    'cloud-and-networking': 2,
                },
            },
            {
                id: 'q6_c',
                letter: 'C',
                text: 'Prompting smart AI tools to analyze cool data',
                badgeColor: 'butter',
                scores: {
                    'data-and-ai': 3,
                    'software-development': 2,
                },
            },
            {
                id: 'q6_d',
                letter: 'D',
                text: 'Picking colors, fonts, and icons for an app theme',
                badgeColor: 'peach',
                scores: {
                    'ui-ux-design': 3,
                    'mobile-development': 2,
                },
            },
        ],
    },

    // =========================================================================
    // DIMENSION 3: Work Style (Questions 7 - 9)
    // Explores flow state, collaboration preference, and daily rhythm
    // =========================================================================
    {
        id: 'q7',
        number: 7,
        dimension: 'Work Style',
        question: 'What daily work rhythm sounds most satisfying?',
        description: 'Consider the atmosphere where time flies by without you noticing.',
        options: [
            {
                id: 'q7_a',
                letter: 'A',
                text: 'Headphones on, writing code, and building features',
                badgeColor: 'lavender',
                scores: {
                    'software-development': 3,
                    'mobile-development': 2,
                },
            },
            {
                id: 'q7_b',
                letter: 'B',
                text: 'Brainstorming ideas and sketching screens with users',
                badgeColor: 'mint',
                scores: {
                    'ui-ux-design': 3,
                    'it-support': 2,
                },
            },
            {
                id: 'q7_c',
                letter: 'C',
                text: 'Clicking through apps like a detective hunting bugs',
                badgeColor: 'butter',
                scores: {
                    'quality-assurance': 3,
                    'data-and-ai': 2,
                },
            },
            {
                id: 'q7_d',
                letter: 'D',
                text: 'Saving the day when someone’s tech breaks down',
                badgeColor: 'peach',
                scores: {
                    'it-support': 3,
                    'ui-ux-design': 2,
                },
            },
        ],
    },
    {
        id: 'q8',
        number: 8,
        dimension: 'Work Style',
        question: 'If you had a big responsibility on a team, which role fits you?',
        description: 'Every team needs people handling different important tasks.',
        options: [
            {
                id: 'q8_a',
                letter: 'A',
                text: 'Guarding private accounts and keeping hackers out',
                badgeColor: 'lavender',
                scores: {
                    cybersecurity: 3,
                    'cloud-and-networking': 2,
                },
            },
            {
                id: 'q8_b',
                letter: 'B',
                text: 'Keeping servers and internet online 24/7',
                badgeColor: 'mint',
                scores: {
                    'cloud-and-networking': 3,
                    cybersecurity: 2,
                },
            },
            {
                id: 'q8_c',
                letter: 'C',
                text: 'Fact-checking data so the team makes smart choices',
                badgeColor: 'butter',
                scores: {
                    'data-and-ai': 3,
                    'quality-assurance': 2,
                },
            },
            {
                id: 'q8_d',
                letter: 'D',
                text: 'Keeping phone apps fast so battery lasts longer',
                badgeColor: 'peach',
                scores: {
                    'mobile-development': 3,
                    'ui-ux-design': 2,
                },
            },
        ],
    },
    {
        id: 'q9',
        number: 9,
        dimension: 'Work Style',
        question: 'The day before a major app release, where do you jump in?',
        description: 'The launch countdown is ticking — where does your energy go?',
        options: [
            {
                id: 'q9_a',
                letter: 'A',
                text: 'Prepping servers so heavy traffic won’t crash the site',
                badgeColor: 'lavender',
                scores: {
                    'cloud-and-networking': 3,
                    'it-support': 2,
                },
            },
            {
                id: 'q9_b',
                letter: 'B',
                text: 'Polishing code so every button loads instantly',
                badgeColor: 'mint',
                scores: {
                    'software-development': 3,
                    'data-and-ai': 2,
                },
            },
            {
                id: 'q9_c',
                letter: 'C',
                text: 'Running a checklist to make sure nothing crashes',
                badgeColor: 'butter',
                scores: {
                    'quality-assurance': 3,
                    cybersecurity: 2,
                },
            },
            {
                id: 'q9_d',
                letter: 'D',
                text: 'Checking with real users that instructions are clear',
                badgeColor: 'peach',
                scores: {
                    'ui-ux-design': 3,
                    'quality-assurance': 2,
                },
            },
        ],
    },

    // =========================================================================
    // DIMENSION 4: Real-World Impact (Questions 10 - 12)
    // Explores what impact, headlines, and future superpowers feel most fulfilling
    // =========================================================================
    {
        id: 'q10',
        number: 10,
        dimension: 'Real-World Impact',
        question: 'Which tech headline would you be proudest to be behind?',
        description: 'Picture a post highlighting something you helped create.',
        options: [
            {
                id: 'q10_a',
                letter: 'A',
                text: '"New Student App Hits #1 with 1M Downloads"',
                badgeColor: 'lavender',
                scores: {
                    'mobile-development': 3,
                    'software-development': 2,
                },
            },
            {
                id: 'q10_b',
                letter: 'B',
                text: '"Smart AI Model Spots Medical Illness Early"',
                badgeColor: 'mint',
                scores: {
                    'data-and-ai': 3,
                    'mobile-development': 2,
                },
            },
            {
                id: 'q10_c',
                letter: 'C',
                text: '"Security Team Blocks Cyberattack on Accounts"',
                badgeColor: 'butter',
                scores: {
                    cybersecurity: 3,
                    'cloud-and-networking': 2,
                },
            },
            {
                id: 'q10_d',
                letter: 'D',
                text: '"App Praised for Being 100% Crash-Free & Simple"',
                badgeColor: 'peach',
                scores: {
                    'quality-assurance': 3,
                    'ui-ux-design': 2,
                },
            },
        ],
    },
    {
        id: 'q11',
        number: 11,
        dimension: 'Real-World Impact',
        question: 'At the end of the day, what accomplishment makes you smile?',
        description: 'Think about what gives you that warm feeling of achievement.',
        options: [
            {
                id: 'q11_a',
                letter: 'A',
                text: 'Fixing someone’s broken laptop and relieving their stress',
                badgeColor: 'lavender',
                scores: {
                    'it-support': 3,
                    'ui-ux-design': 2,
                },
            },
            {
                id: 'q11_b',
                letter: 'B',
                text: 'Catching a tiny flaw that saved thousands from headaches',
                badgeColor: 'mint',
                scores: {
                    'quality-assurance': 3,
                    'software-development': 2,
                },
            },
            {
                id: 'q11_c',
                letter: 'C',
                text: 'Keeping systems running all day without a single outage',
                badgeColor: 'butter',
                scores: {
                    'cloud-and-networking': 3,
                    cybersecurity: 2,
                },
            },
            {
                id: 'q11_d',
                letter: 'D',
                text: 'Automating a boring 3-hour chore into one click',
                badgeColor: 'peach',
                scores: {
                    'software-development': 3,
                    'data-and-ai': 2,
                },
            },
        ],
    },
    {
        id: 'q12',
        number: 12,
        dimension: 'Real-World Impact',
        question: 'What tech superpower would you love to master?',
        description: 'Fast-forward a few years — what skill would make you feel unstoppable?',
        options: [
            {
                id: 'q12_a',
                letter: 'A',
                text: 'The Digital Guardian: Finding weaknesses and protecting privacy',
                badgeColor: 'lavender',
                scores: {
                    cybersecurity: 3,
                    'it-support': 2,
                },
            },
            {
                id: 'q12_b',
                letter: 'B',
                text: 'The Insight Finder: Turning messy data into smart forecasts',
                badgeColor: 'mint',
                scores: {
                    'data-and-ai': 3,
                    cybersecurity: 2,
                },
            },
            {
                id: 'q12_c',
                letter: 'C',
                text: 'The App Creator: Building smooth apps millions use daily',
                badgeColor: 'butter',
                scores: {
                    'mobile-development': 3,
                    'data-and-ai': 2,
                },
            },
            {
                id: 'q12_d',
                letter: 'D',
                text: 'The Master Fixer: Knowing hardware and networks inside out',
                badgeColor: 'peach',
                scores: {
                    'it-support': 3,
                    'data-and-ai': 2,
                },
            },
        ],
    },
];
