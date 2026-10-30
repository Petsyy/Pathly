import { QuizQuestion } from '../types';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
    {
        id: 'q1',
        number: 1,
        question: 'What kind of activity sounds most interesting to you?',
        options: [
            {
                id: 'q1_a',
                letter: 'A',
                text: 'Building something with code',
                badgeColor: 'lavender',
                scores: {
                    'software-development': 3,
                    'mobile-development': 2,
                },
            },
            {
                id: 'q1_b',
                letter: 'B',
                text: 'Designing beautiful interfaces',
                badgeColor: 'mint',
                scores: {
                    'ui-ux-design': 3,
                    'software-development': 1,
                },
            },
            {
                id: 'q1_c',
                letter: 'C',
                text: 'Solving puzzles and security problems',
                badgeColor: 'butter',
                scores: {
                    cybersecurity: 3,
                    'cloud-and-networking': 1,
                },
            },
            {
                id: 'q1_d',
                letter: 'D',
                text: 'Finding patterns in data',
                badgeColor: 'peach',
                scores: {
                    'data-and-ai': 3,
                    'quality-assurance': 1,
                },
            },
        ],
    },
    {
        id: 'q2',
        number: 2,
        question: 'When you use an app or website that has a bug, what do you think?',
        options: [
            {
                id: 'q2_a',
                letter: 'A',
                text: 'I want to figure out why it broke and fix the code',
                badgeColor: 'lavender',
                scores: {
                    'software-development': 3,
                    'quality-assurance': 2,
                },
            },
            {
                id: 'q2_b',
                letter: 'B',
                text: 'The layout and buttons are confusing — I would redesign this',
                badgeColor: 'mint',
                scores: {
                    'ui-ux-design': 3,
                    'mobile-development': 1,
                },
            },
            {
                id: 'q2_c',
                letter: 'C',
                text: 'Is this vulnerability putting user data at risk?',
                badgeColor: 'butter',
                scores: {
                    cybersecurity: 3,
                    'cloud-and-networking': 2,
                },
            },
            {
                id: 'q2_d',
                letter: 'D',
                text: 'I want to help the frustrated person figure out what to do',
                badgeColor: 'peach',
                scores: {
                    'it-support': 3,
                    'quality-assurance': 1,
                },
            },
        ],
    },
    {
        id: 'q3',
        number: 3,
        question: 'Which creation would you feel proudest showing your friends?',
        options: [
            {
                id: 'q3_a',
                letter: 'A',
                text: 'An app on their smartphone they use every single day',
                badgeColor: 'lavender',
                scores: {
                    'mobile-development': 3,
                    'software-development': 2,
                },
            },
            {
                id: 'q3_b',
                letter: 'B',
                text: 'A sleek, intuitive design for a new product',
                badgeColor: 'mint',
                scores: {
                    'ui-ux-design': 3,
                    'mobile-development': 1,
                },
            },
            {
                id: 'q3_c',
                letter: 'C',
                text: 'An AI assistant or predictive model that learns over time',
                badgeColor: 'butter',
                scores: {
                    'data-and-ai': 3,
                    'software-development': 1,
                },
            },
            {
                id: 'q3_d',
                letter: 'D',
                text: 'A secure cloud server infrastructure that never goes down',
                badgeColor: 'peach',
                scores: {
                    'cloud-and-networking': 3,
                    cybersecurity: 2,
                },
            },
        ],
    },
    {
        id: 'q4',
        number: 4,
        question: 'How do you like to solve problems?',
        options: [
            {
                id: 'q4_a',
                letter: 'A',
                text: 'Breaking a complex system into clean, logical building blocks',
                badgeColor: 'lavender',
                scores: {
                    'software-development': 3,
                    'cloud-and-networking': 2,
                },
            },
            {
                id: 'q4_b',
                letter: 'B',
                text: 'Empathizing with users to make their lives simpler and happier',
                badgeColor: 'mint',
                scores: {
                    'ui-ux-design': 3,
                    'it-support': 2,
                },
            },
            {
                id: 'q4_c',
                letter: 'C',
                text: 'Hunting down subtle flaws, edge cases, and hidden errors',
                badgeColor: 'butter',
                scores: {
                    'quality-assurance': 3,
                    cybersecurity: 2,
                },
            },
            {
                id: 'q4_d',
                letter: 'D',
                text: 'Analyzing charts and numbers to uncover surprising trends',
                badgeColor: 'peach',
                scores: {
                    'data-and-ai': 3,
                    'quality-assurance': 1,
                },
            },
        ],
    },
    {
        id: 'q5',
        number: 5,
        question: 'Which tech superpower sounds most exciting to have?',
        options: [
            {
                id: 'q5_a',
                letter: 'A',
                text: 'Ethical hacker: penetrating systems to safeguard digital privacy',
                badgeColor: 'lavender',
                scores: {
                    cybersecurity: 3,
                    'cloud-and-networking': 1,
                },
            },
            {
                id: 'q5_b',
                letter: 'B',
                text: 'Mobile architect: crafting silky-smooth mobile experiences',
                badgeColor: 'mint',
                scores: {
                    'mobile-development': 3,
                    'ui-ux-design': 1,
                },
            },
            {
                id: 'q5_c',
                letter: 'C',
                text: 'Invisible backbone: powering global cloud networks and servers',
                badgeColor: 'butter',
                scores: {
                    'cloud-and-networking': 3,
                    'it-support': 1,
                },
            },
            {
                id: 'q5_d',
                letter: 'D',
                text: 'Go-to troubleshooter: diagnosing any device or system on the fly',
                badgeColor: 'peach',
                scores: {
                    'it-support': 3,
                    'cloud-and-networking': 1,
                },
            },
        ],
    },
    {
        id: 'q6',
        number: 6,
        question: 'What kind of work environment feels most appealing?',
        options: [
            {
                id: 'q6_a',
                letter: 'A',
                text: 'Hands-on coding: building features and seeing results instantly',
                badgeColor: 'lavender',
                scores: {
                    'software-development': 3,
                    'mobile-development': 2,
                },
            },
            {
                id: 'q6_b',
                letter: 'B',
                text: 'Visual & collaborative: sketching wireframes and talking to users',
                badgeColor: 'mint',
                scores: {
                    'ui-ux-design': 3,
                    'quality-assurance': 1,
                },
            },
            {
                id: 'q6_c',
                letter: 'C',
                text: 'High-stakes defense: staying ahead of cyber threats and breaches',
                badgeColor: 'butter',
                scores: {
                    cybersecurity: 3,
                    'cloud-and-networking': 2,
                },
            },
            {
                id: 'q6_d',
                letter: 'D',
                text: 'People & hardware: helping real teammates get back to work smoothly',
                badgeColor: 'peach',
                scores: {
                    'it-support': 3,
                    'quality-assurance': 1,
                },
            },
        ],
    },
    {
        id: 'q7',
        number: 7,
        question: 'Which statement resonates with you most?',
        options: [
            {
                id: 'q7_a',
                letter: 'A',
                text: '“Quality matters — I want to test everything before anyone sees it”',
                badgeColor: 'lavender',
                scores: {
                    'quality-assurance': 3,
                    'software-development': 1,
                },
            },
            {
                id: 'q7_b',
                letter: 'B',
                text: '“Data is knowledge — I want to train intelligent models from it”',
                badgeColor: 'mint',
                scores: {
                    'data-and-ai': 3,
                    'software-development': 1,
                },
            },
            {
                id: 'q7_c',
                letter: 'C',
                text: '“Connectivity is king — I want servers and clouds talking flawlessly”',
                badgeColor: 'butter',
                scores: {
                    'cloud-and-networking': 3,
                    cybersecurity: 1,
                },
            },
            {
                id: 'q7_d',
                letter: 'D',
                text: '“People need guidance — I enjoy demystifying tech for others”',
                badgeColor: 'peach',
                scores: {
                    'it-support': 3,
                    'ui-ux-design': 1,
                },
            },
        ],
    },
    {
        id: 'q8',
        number: 8,
        question: 'If you had one free weekend to experiment with tech, you would...',
        options: [
            {
                id: 'q8_a',
                letter: 'A',
                text: 'Code a web app or automate a personal routine',
                badgeColor: 'lavender',
                scores: {
                    'software-development': 3,
                    'mobile-development': 2,
                },
            },
            {
                id: 'q8_b',
                letter: 'B',
                text: 'Build an interactive iOS or Android prototype',
                badgeColor: 'mint',
                scores: {
                    'mobile-development': 3,
                    'ui-ux-design': 2,
                },
            },
            {
                id: 'q8_c',
                letter: 'C',
                text: 'Set up home lab servers or experiment with network firewalls',
                badgeColor: 'butter',
                scores: {
                    'cloud-and-networking': 3,
                    cybersecurity: 2,
                },
            },
            {
                id: 'q8_d',
                letter: 'D',
                text: 'Play with AI prompts, image generators, and data visualizations',
                badgeColor: 'peach',
                scores: {
                    'data-and-ai': 3,
                    'ui-ux-design': 1,
                },
            },
        ],
    },
];

