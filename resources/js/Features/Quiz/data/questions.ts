import { QuizQuestion } from '../types';

export const QUIZ_QUESTION_BANK: QuizQuestion[] = [
    // =========================================================================
    // DIMENSION 1: Problem Solving (Questions 1 - 6)
    // Explores natural instincts when faced with challenges, puzzles, and bugs
    // =========================================================================
    {
        id: 'q1_freeze',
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
        id: 'q2_challenge',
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
        id: 'q3_project',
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
    {
        id: 'q4_wifi_crisis',
        number: 4,
        dimension: 'Problem Solving',
        question: 'When the school enrollment website suddenly crashes, what catches your interest most?',
        description: 'Think about what you naturally wonder about when an important service goes down.',
        options: [
            {
                id: 'q4_wifi_a',
                letter: 'A',
                text: 'Checking if heavy student traffic overloaded the servers',
                badgeColor: 'butter',
                scores: {
                    'cloud-and-networking': 3,
                    'it-support': 2,
                },
            },
            {
                id: 'q4_wifi_b',
                letter: 'B',
                text: 'Helping classmates step-by-step to submit their forms',
                badgeColor: 'peach',
                scores: {
                    'it-support': 3,
                    'ui-ux-design': 2,
                },
            },
            {
                id: 'q4_wifi_c',
                letter: 'C',
                text: 'Investigating if suspicious activity targeted the portal',
                badgeColor: 'lavender',
                scores: {
                    cybersecurity: 3,
                    'cloud-and-networking': 2,
                },
            },
            {
                id: 'q4_wifi_d',
                letter: 'D',
                text: 'Wondering what coding bug broke the submission page',
                badgeColor: 'mint',
                scores: {
                    'software-development': 3,
                    'quality-assurance': 2,
                },
            },
        ],
    },
    {
        id: 'q5_messy_files',
        number: 5,
        dimension: 'Problem Solving',
        question: 'Your group is building an online project for class. What catches your eye to fix?',
        description: 'Consider which part of a digital project you naturally want to improve first.',
        options: [
            {
                id: 'q5_messy_a',
                letter: 'A',
                text: 'Making the layout clean, readable, and pretty',
                badgeColor: 'mint',
                scores: {
                    'ui-ux-design': 3,
                    'mobile-development': 2,
                },
            },
            {
                id: 'q5_messy_b',
                letter: 'B',
                text: 'Organizing facts, charts, and survey numbers',
                badgeColor: 'lavender',
                scores: {
                    'data-and-ai': 3,
                    'software-development': 2,
                },
            },
            {
                id: 'q5_messy_c',
                letter: 'C',
                text: 'Clicking through to catch any typos or errors',
                badgeColor: 'butter',
                scores: {
                    'quality-assurance': 3,
                    'software-development': 2,
                },
            },
            {
                id: 'q5_messy_d',
                letter: 'D',
                text: 'Fixing slow loading buttons and features',
                badgeColor: 'peach',
                scores: {
                    'software-development': 3,
                    'cloud-and-networking': 2,
                },
            },
        ],
    },
    {
        id: 'q6_phantom_alert',
        number: 6,
        dimension: 'Problem Solving',
        question: 'A new app you downloaded keeps lagging and draining battery quickly. What’s your first move?',
        description: 'Think about how you troubleshoot annoying tech hiccups on your personal gadgets.',
        options: [
            {
                id: 'q6_phantom_a',
                letter: 'A',
                text: 'Check app permissions for suspicious access',
                badgeColor: 'butter',
                scores: {
                    cybersecurity: 3,
                    'mobile-development': 2,
                },
            },
            {
                id: 'q6_phantom_b',
                letter: 'B',
                text: 'See which app features run in background',
                badgeColor: 'lavender',
                scores: {
                    'mobile-development': 3,
                    'software-development': 2,
                },
            },
            {
                id: 'q6_phantom_c',
                letter: 'C',
                text: 'Test closing apps one-by-one to isolate it',
                badgeColor: 'mint',
                scores: {
                    'quality-assurance': 3,
                    'it-support': 2,
                },
            },
            {
                id: 'q6_phantom_d',
                letter: 'D',
                text: 'Clear cache and restart the device cleanly',
                badgeColor: 'peach',
                scores: {
                    'it-support': 3,
                    'cloud-and-networking': 2,
                },
            },
        ],
    },

    // =========================================================================
    // DIMENSION 2: Tangible Creation (Questions 7 - 12)
    // Explores what students feel proudest creating and experimenting with
    // =========================================================================
    {
        id: 'q7_tech_event',
        number: 7,
        dimension: 'Tangible Creation',
        question: 'At a weekend tech event, what would you love to build?',
        description: 'Think about what you would be proudest to show on your phone or laptop.',
        options: [
            {
                id: 'q7_event_a',
                letter: 'A',
                text: 'A social website where students post and chat',
                badgeColor: 'lavender',
                scores: {
                    'software-development': 3,
                    'data-and-ai': 2,
                },
            },
            {
                id: 'q7_event_b',
                letter: 'B',
                text: 'A smartphone app with camera filters and alerts',
                badgeColor: 'mint',
                scores: {
                    'mobile-development': 3,
                    'ui-ux-design': 2,
                },
            },
            {
                id: 'q7_event_c',
                letter: 'C',
                text: 'A smart bot that recommends movies or music',
                badgeColor: 'butter',
                scores: {
                    'data-and-ai': 3,
                    'software-development': 2,
                },
            },
            {
                id: 'q7_event_d',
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
        id: 'q8_coolest_show',
        number: 8,
        dimension: 'Tangible Creation',
        question: 'Which project would feel coolest to show your friends?',
        description: 'Imagine pointing to something and saying, "Look at what I made!"',
        options: [
            {
                id: 'q8_show_a',
                letter: 'A',
                text: 'A gorgeous app design that looks like Spotify',
                badgeColor: 'lavender',
                scores: {
                    'ui-ux-design': 3,
                    'mobile-development': 2,
                },
            },
            {
                id: 'q8_show_b',
                letter: 'B',
                text: 'A private home server streaming movies and photos',
                badgeColor: 'mint',
                scores: {
                    'cloud-and-networking': 3,
                    'it-support': 2,
                },
            },
            {
                id: 'q8_show_c',
                letter: 'C',
                text: 'A security scanner that catches sneaky scams',
                badgeColor: 'butter',
                scores: {
                    cybersecurity: 3,
                    'it-support': 2,
                },
            },
            {
                id: 'q8_show_d',
                letter: 'D',
                text: 'A bug-hunting checklist that saves a game from crashing',
                badgeColor: 'peach',
                scores: {
                    'quality-assurance': 3,
                    'software-development': 2,
                },
            },
        ],
    },
    {
        id: 'q9_gadget_table',
        number: 9,
        dimension: 'Tangible Creation',
        question: 'With a table full of gadgets and tools, what do you try first?',
        description: 'Pick the hands-on project that sounds most exciting right now.',
        options: [
            {
                id: 'q9_table_a',
                letter: 'A',
                text: 'Testing a mini game you coded on a real phone',
                badgeColor: 'lavender',
                scores: {
                    'mobile-development': 3,
                    'software-development': 2,
                },
            },
            {
                id: 'q9_table_b',
                letter: 'B',
                text: 'Opening up a slow laptop to upgrade parts',
                badgeColor: 'mint',
                scores: {
                    'it-support': 3,
                    'cloud-and-networking': 2,
                },
            },
            {
                id: 'q9_table_c',
                letter: 'C',
                text: 'Prompting smart AI tools to analyze cool data',
                badgeColor: 'butter',
                scores: {
                    'data-and-ai': 3,
                    'software-development': 2,
                },
            },
            {
                id: 'q9_table_d',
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
    {
        id: 'q10_hackathon_role',
        number: 10,
        dimension: 'Tangible Creation',
        question: 'If your school asked students to create a new campus tool, what would you love to build?',
        description: 'Imagine working with fellow students on a fun new school project.',
        options: [
            {
                id: 'q10_hack_a',
                letter: 'A',
                text: 'The core system that saves student accounts',
                badgeColor: 'lavender',
                scores: {
                    'software-development': 3,
                    'cloud-and-networking': 2,
                },
            },
            {
                id: 'q10_hack_b',
                letter: 'B',
                text: 'The colorful, easy-to-use screen layout',
                badgeColor: 'mint',
                scores: {
                    'ui-ux-design': 3,
                    'mobile-development': 2,
                },
            },
            {
                id: 'q10_hack_c',
                letter: 'C',
                text: 'A smart feature recommending campus events',
                badgeColor: 'butter',
                scores: {
                    'data-and-ai': 3,
                    'software-development': 2,
                },
            },
            {
                id: 'q10_hack_d',
                letter: 'D',
                text: 'The online connection keeping it always active',
                badgeColor: 'peach',
                scores: {
                    'cloud-and-networking': 3,
                    'quality-assurance': 2,
                },
            },
        ],
    },
    {
        id: 'q11_workspace_build',
        number: 11,
        dimension: 'Tangible Creation',
        question: 'You win a contest to upgrade your study setup with dream tech gear. What do you pick?',
        description: 'What gear reflects the kind of creator you dream of becoming?',
        options: [
            {
                id: 'q11_work_a',
                letter: 'A',
                text: 'A custom computer rig you assemble yourself',
                badgeColor: 'peach',
                scores: {
                    'it-support': 3,
                    cybersecurity: 2,
                },
            },
            {
                id: 'q11_work_b',
                letter: 'B',
                text: 'A giant high-resolution screen for designing',
                badgeColor: 'mint',
                scores: {
                    'ui-ux-design': 3,
                    'mobile-development': 2,
                },
            },
            {
                id: 'q11_work_c',
                letter: 'C',
                text: 'A fast home storage unit for safe backups',
                badgeColor: 'butter',
                scores: {
                    'cloud-and-networking': 3,
                    'software-development': 2,
                },
            },
            {
                id: 'q11_work_d',
                letter: 'D',
                text: 'Multiple phones and tablets for trying apps',
                badgeColor: 'lavender',
                scores: {
                    'mobile-development': 3,
                    'quality-assurance': 2,
                },
            },
        ],
    },
    {
        id: 'q12_weekend_tinker',
        number: 12,
        dimension: 'Tangible Creation',
        question: 'You have a free weekend afternoon to play around with tech. What sounds most fun?',
        description: 'No grades, no deadlines — just pure curiosity and hands-on fun.',
        options: [
            {
                id: 'q12_tinker_a',
                letter: 'A',
                text: 'Finding secret safety tricks and digital locks',
                badgeColor: 'butter',
                scores: {
                    cybersecurity: 3,
                    'quality-assurance': 2,
                },
            },
            {
                id: 'q12_tinker_b',
                letter: 'B',
                text: 'Teaching a computer to predict game winners',
                badgeColor: 'lavender',
                scores: {
                    'data-and-ai': 3,
                    'software-development': 2,
                },
            },
            {
                id: 'q12_tinker_c',
                letter: 'C',
                text: 'Finding hilarious glitches in your favorite game',
                badgeColor: 'peach',
                scores: {
                    'quality-assurance': 3,
                    'cloud-and-networking': 2,
                },
            },
            {
                id: 'q12_tinker_d',
                letter: 'D',
                text: 'Customizing a cute home screen widget',
                badgeColor: 'mint',
                scores: {
                    'mobile-development': 3,
                    'ui-ux-design': 2,
                },
            },
        ],
    },

    // =========================================================================
    // DIMENSION 3: Work Style (Questions 13 - 18)
    // Explores flow state, collaboration preference, and daily rhythm
    // =========================================================================
    {
        id: 'q13_daily_rhythm',
        number: 13,
        dimension: 'Work Style',
        question: 'What daily work rhythm sounds most satisfying?',
        description: 'Consider the atmosphere where time flies by without you noticing.',
        options: [
            {
                id: 'q13_rhythm_a',
                letter: 'A',
                text: 'Headphones on, writing code, and building features',
                badgeColor: 'lavender',
                scores: {
                    'software-development': 3,
                    'mobile-development': 2,
                },
            },
            {
                id: 'q13_rhythm_b',
                letter: 'B',
                text: 'Brainstorming ideas and sketching screens with users',
                badgeColor: 'mint',
                scores: {
                    'ui-ux-design': 3,
                    'it-support': 2,
                },
            },
            {
                id: 'q13_rhythm_c',
                letter: 'C',
                text: 'Clicking through apps like a detective hunting bugs',
                badgeColor: 'butter',
                scores: {
                    'quality-assurance': 3,
                    'data-and-ai': 2,
                },
            },
            {
                id: 'q13_rhythm_d',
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
        id: 'q14_team_responsibility',
        number: 14,
        dimension: 'Work Style',
        question: 'When contributing to a big group project, what responsibility do you naturally prefer to own?',
        description: 'Every team needs different strengths to make a project succeed.',
        options: [
            {
                id: 'q14_resp_a',
                letter: 'A',
                text: 'Guarding private accounts and keeping files secure',
                badgeColor: 'lavender',
                scores: {
                    cybersecurity: 3,
                    'cloud-and-networking': 2,
                },
            },
            {
                id: 'q14_resp_b',
                letter: 'B',
                text: 'Keeping the network, servers, and connections running',
                badgeColor: 'mint',
                scores: {
                    'cloud-and-networking': 3,
                    cybersecurity: 2,
                },
            },
            {
                id: 'q14_resp_c',
                letter: 'C',
                text: 'Organizing survey data so the team makes smart choices',
                badgeColor: 'butter',
                scores: {
                    'data-and-ai': 3,
                    'quality-assurance': 2,
                },
            },
            {
                id: 'q14_resp_d',
                letter: 'D',
                text: 'Optimizing the mobile screens for speed and battery',
                badgeColor: 'peach',
                scores: {
                    'mobile-development': 3,
                    'ui-ux-design': 2,
                },
            },
        ],
    },
    {
        id: 'q15_launch_eve',
        number: 15,
        dimension: 'Work Style',
        question: 'The day before a major app release, where do you jump in?',
        description: 'The launch countdown is ticking — where does your energy go?',
        options: [
            {
                id: 'q15_eve_a',
                letter: 'A',
                text: 'Prepping servers so heavy traffic won’t crash the site',
                badgeColor: 'lavender',
                scores: {
                    'cloud-and-networking': 3,
                    'it-support': 2,
                },
            },
            {
                id: 'q15_eve_b',
                letter: 'B',
                text: 'Polishing code so every button loads instantly',
                badgeColor: 'mint',
                scores: {
                    'software-development': 3,
                    'data-and-ai': 2,
                },
            },
            {
                id: 'q15_eve_c',
                letter: 'C',
                text: 'Running a checklist to make sure nothing crashes',
                badgeColor: 'butter',
                scores: {
                    'quality-assurance': 3,
                    cybersecurity: 2,
                },
            },
            {
                id: 'q15_eve_d',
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
    {
        id: 'q16_quiet_focus',
        number: 16,
        dimension: 'Work Style',
        question: 'When you’re in the zone working on a personal project, what keeps you hooked for hours?',
        description: 'Think of an activity where time flies by without you noticing.',
        options: [
            {
                id: 'q16_focus_a',
                letter: 'A',
                text: 'Making all the buttons and logic work smoothly',
                badgeColor: 'lavender',
                scores: {
                    'software-development': 3,
                    'cloud-and-networking': 2,
                },
            },
            {
                id: 'q16_focus_b',
                letter: 'B',
                text: 'Tweaking colors, spacing, and font sizes',
                badgeColor: 'mint',
                scores: {
                    'ui-ux-design': 3,
                    'quality-assurance': 2,
                },
            },
            {
                id: 'q16_focus_c',
                letter: 'C',
                text: 'Setting up passwords and strong privacy settings',
                badgeColor: 'butter',
                scores: {
                    cybersecurity: 3,
                    'it-support': 2,
                },
            },
            {
                id: 'q16_focus_d',
                letter: 'D',
                text: 'Exploring facts and creating colorful charts',
                badgeColor: 'peach',
                scores: {
                    'data-and-ai': 3,
                    'software-development': 2,
                },
            },
        ],
    },
    {
        id: 'q17_urgent_issue',
        number: 17,
        dimension: 'Work Style',
        question: 'During a school festival, the club registration desk has a tech issue. Where do you help?',
        description: 'Imagine stepping in to help your classmates during a busy event.',
        options: [
            {
                id: 'q17_urg_a',
                letter: 'A',
                text: 'Checking cables, plugs, and audio devices',
                badgeColor: 'peach',
                scores: {
                    'it-support': 3,
                    'ui-ux-design': 2,
                },
            },
            {
                id: 'q17_urg_b',
                letter: 'B',
                text: 'Fixing the sign-up form so it submits',
                badgeColor: 'lavender',
                scores: {
                    'software-development': 3,
                    'quality-assurance': 2,
                },
            },
            {
                id: 'q17_urg_c',
                letter: 'C',
                text: 'Setting up a fast Wi-Fi hotspot for everyone',
                badgeColor: 'butter',
                scores: {
                    'cloud-and-networking': 3,
                    cybersecurity: 2,
                },
            },
            {
                id: 'q17_urg_d',
                letter: 'D',
                text: 'Verifying attendee names were saved correctly',
                badgeColor: 'mint',
                scores: {
                    'quality-assurance': 3,
                    'data-and-ai': 2,
                },
            },
        ],
    },
    {
        id: 'q18_praise_boost',
        number: 18,
        dimension: 'Work Style',
        question: 'Which compliment on a group project would make you smile the most?',
        description: 'Notice what words make you feel genuinely valued for your unique strengths.',
        options: [
            {
                id: 'q18_praise_a',
                letter: 'A',
                text: '“Your design looks so clean and friendly!”',
                badgeColor: 'mint',
                scores: {
                    'ui-ux-design': 3,
                    'mobile-development': 2,
                },
            },
            {
                id: 'q18_praise_b',
                letter: 'B',
                text: '“Our files are safe thanks to your setup!”',
                badgeColor: 'butter',
                scores: {
                    cybersecurity: 3,
                    'cloud-and-networking': 2,
                },
            },
            {
                id: 'q18_praise_c',
                letter: 'C',
                text: '“You caught the mistake before the teacher saw it!”',
                badgeColor: 'peach',
                scores: {
                    'quality-assurance': 3,
                    'software-development': 2,
                },
            },
            {
                id: 'q18_praise_d',
                letter: 'D',
                text: '“Your charts made our report look so smart!”',
                badgeColor: 'lavender',
                scores: {
                    'data-and-ai': 3,
                    'software-development': 2,
                },
            },
        ],
    },

    // =========================================================================
    // DIMENSION 4: Real-World Impact (Questions 19 - 24)
    // Explores what impact, headlines, and future superpowers feel most fulfilling
    // =========================================================================
    {
        id: 'q19_headline',
        number: 19,
        dimension: 'Real-World Impact',
        question: 'Which tech headline would you be proudest to be behind?',
        description: 'Picture a post highlighting something you helped create.',
        options: [
            {
                id: 'q19_head_a',
                letter: 'A',
                text: '"New Student App Hits #1 with 1M Downloads"',
                badgeColor: 'lavender',
                scores: {
                    'mobile-development': 3,
                    'software-development': 2,
                },
            },
            {
                id: 'q19_head_b',
                letter: 'B',
                text: '"Smart AI Model Spots Medical Illness Early"',
                badgeColor: 'mint',
                scores: {
                    'data-and-ai': 3,
                    'mobile-development': 2,
                },
            },
            {
                id: 'q19_head_c',
                letter: 'C',
                text: '"Security Team Blocks Cyberattack on Accounts"',
                badgeColor: 'butter',
                scores: {
                    cybersecurity: 3,
                    'cloud-and-networking': 2,
                },
            },
            {
                id: 'q19_head_d',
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
        id: 'q20_smile',
        number: 20,
        dimension: 'Real-World Impact',
        question: 'At the end of the day, what accomplishment makes you smile?',
        description: 'Think about what gives you that warm feeling of achievement.',
        options: [
            {
                id: 'q20_sml_a',
                letter: 'A',
                text: 'Fixing someone’s broken laptop and relieving their stress',
                badgeColor: 'lavender',
                scores: {
                    'it-support': 3,
                    'ui-ux-design': 2,
                },
            },
            {
                id: 'q20_sml_b',
                letter: 'B',
                text: 'Catching a tiny flaw that saved thousands from headaches',
                badgeColor: 'mint',
                scores: {
                    'quality-assurance': 3,
                    'software-development': 2,
                },
            },
            {
                id: 'q20_sml_c',
                letter: 'C',
                text: 'Keeping systems running all day without a single outage',
                badgeColor: 'butter',
                scores: {
                    'cloud-and-networking': 3,
                    cybersecurity: 2,
                },
            },
            {
                id: 'q20_sml_d',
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
        id: 'q21_superpower',
        number: 21,
        dimension: 'Real-World Impact',
        question: 'What digital superpower would you love to master?',
        description: 'Fast-forward a few years — what skill would make you feel most proud?',
        options: [
            {
                id: 'q21_pwr_a',
                letter: 'A',
                text: 'Finding security weaknesses and protecting user privacy',
                badgeColor: 'lavender',
                scores: {
                    cybersecurity: 3,
                    'it-support': 2,
                },
            },
            {
                id: 'q21_pwr_b',
                letter: 'B',
                text: 'Turning messy data into smart forecasts and trends',
                badgeColor: 'mint',
                scores: {
                    'data-and-ai': 3,
                    cybersecurity: 2,
                },
            },
            {
                id: 'q21_pwr_c',
                letter: 'C',
                text: 'Building smooth phone apps that people use daily',
                badgeColor: 'butter',
                scores: {
                    'mobile-development': 3,
                    'data-and-ai': 2,
                },
            },
            {
                id: 'q21_pwr_d',
                letter: 'D',
                text: 'Knowing hardware devices and networks inside out',
                badgeColor: 'peach',
                scores: {
                    'it-support': 3,
                    'data-and-ai': 2,
                },
            },
        ],
    },
    {
        id: 'q22_society_problem',
        number: 22,
        dimension: 'Real-World Impact',
        question: 'If you could use technology to help your community, which project would you choose?',
        description: 'What kind of difference would you want your daily work to make in the world?',
        options: [
            {
                id: 'q22_soc_a',
                letter: 'A',
                text: 'Protecting elderly neighbors from online scams',
                badgeColor: 'butter',
                scores: {
                    cybersecurity: 3,
                    'it-support': 2,
                },
            },
            {
                id: 'q22_soc_b',
                letter: 'B',
                text: 'Making apps easy for people with disabilities',
                badgeColor: 'mint',
                scores: {
                    'ui-ux-design': 3,
                    'mobile-development': 2,
                },
            },
            {
                id: 'q22_soc_c',
                letter: 'C',
                text: 'Using weather data to warn about floods',
                badgeColor: 'lavender',
                scores: {
                    'data-and-ai': 3,
                    'software-development': 2,
                },
            },
            {
                id: 'q22_soc_d',
                letter: 'D',
                text: 'Bringing free Wi-Fi to remote community centers',
                badgeColor: 'peach',
                scores: {
                    'cloud-and-networking': 3,
                    'it-support': 2,
                },
            },
        ],
    },
    {
        id: 'q23_one_year_in',
        number: 23,
        dimension: 'Real-World Impact',
        question: 'After graduating and starting in tech, what first achievement would make you proud?',
        description: 'Picture yourself celebrating your first big career milestone.',
        options: [
            {
                id: 'q23_yr_a',
                letter: 'A',
                text: 'Seeing strangers happily use your phone app',
                badgeColor: 'lavender',
                scores: {
                    'mobile-development': 3,
                    'software-development': 2,
                },
            },
            {
                id: 'q23_yr_b',
                letter: 'B',
                text: 'Being the go-to person who saves the day',
                badgeColor: 'peach',
                scores: {
                    'it-support': 3,
                    'cloud-and-networking': 2,
                },
            },
            {
                id: 'q23_yr_c',
                letter: 'C',
                text: 'Making sure an app launches with zero flaws',
                badgeColor: 'mint',
                scores: {
                    'quality-assurance': 3,
                    'software-development': 2,
                },
            },
            {
                id: 'q23_yr_d',
                letter: 'D',
                text: 'Keeping websites running smoothly without stopping',
                badgeColor: 'butter',
                scores: {
                    'cloud-and-networking': 3,
                    cybersecurity: 2,
                },
            },
        ],
    },
    {
        id: 'q24_tech_legacy',
        number: 24,
        dimension: 'Real-World Impact',
        question: 'Years from now, what would you be happiest to be known for?',
        description: 'Think about what you want your life’s work in tech to stand for.',
        options: [
            {
                id: 'q24_leg_a',
                letter: 'A',
                text: 'Building apps that millions use every day',
                badgeColor: 'lavender',
                scores: {
                    'software-development': 3,
                    'cloud-and-networking': 2,
                },
            },
            {
                id: 'q24_leg_b',
                letter: 'B',
                text: 'Designing digital tools that bring people joy',
                badgeColor: 'mint',
                scores: {
                    'ui-ux-design': 3,
                    'mobile-development': 2,
                },
            },
            {
                id: 'q24_leg_c',
                letter: 'C',
                text: 'Defending important systems and private records',
                badgeColor: 'butter',
                scores: {
                    cybersecurity: 3,
                    'cloud-and-networking': 2,
                },
            },
            {
                id: 'q24_leg_d',
                letter: 'D',
                text: 'Helping doctors or scientists with smart data',
                badgeColor: 'peach',
                scores: {
                    'data-and-ai': 3,
                    'quality-assurance': 2,
                },
            },
        ],
    },
];

// Fallback baseline for static reference if ever needed
export const QUIZ_QUESTIONS: QuizQuestion[] = QUIZ_QUESTION_BANK.slice(0, 12);
