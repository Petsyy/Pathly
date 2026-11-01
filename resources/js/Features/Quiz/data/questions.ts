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
        question: 'The campus Wi-Fi drops 15 minutes before an online exam deadline. What’s your first move?',
        description: 'When sudden connectivity emergencies strike, where do your reflexes go?',
        options: [
            {
                id: 'q4_wifi_a',
                letter: 'A',
                text: 'Reboot routers and reset IP/DNS routes',
                badgeColor: 'butter',
                scores: {
                    'cloud-and-networking': 3,
                    'it-support': 2,
                },
            },
            {
                id: 'q4_wifi_b',
                letter: 'B',
                text: 'Hotspot your phone to help classmates',
                badgeColor: 'peach',
                scores: {
                    'it-support': 3,
                    'ui-ux-design': 2,
                },
            },
            {
                id: 'q4_wifi_c',
                letter: 'C',
                text: 'Check if it’s a network cyberattack',
                badgeColor: 'lavender',
                scores: {
                    cybersecurity: 3,
                    'cloud-and-networking': 2,
                },
            },
            {
                id: 'q4_wifi_d',
                letter: 'D',
                text: 'Check server logs to save exam data',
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
        question: 'Your team’s shared project file is messy, slow, and confusing. How do you tackle it?',
        description: 'Think about how you prefer bringing order to chaotic digital projects.',
        options: [
            {
                id: 'q5_messy_a',
                letter: 'A',
                text: 'Redesign the layout and navigation',
                badgeColor: 'mint',
                scores: {
                    'ui-ux-design': 3,
                    'mobile-development': 2,
                },
            },
            {
                id: 'q5_messy_b',
                letter: 'B',
                text: 'Write a script to clean and sort data',
                badgeColor: 'lavender',
                scores: {
                    'data-and-ai': 3,
                    'software-development': 2,
                },
            },
            {
                id: 'q5_messy_c',
                letter: 'C',
                text: 'Test all links to log what’s broken',
                badgeColor: 'butter',
                scores: {
                    'quality-assurance': 3,
                    'software-development': 2,
                },
            },
            {
                id: 'q5_messy_d',
                letter: 'D',
                text: 'Refactor code so it loads faster',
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
        question: 'A mysterious error notification pops up on your phone every night at 2:00 AM. What do you do?',
        description: 'Picture yourself playing digital detective with strange tech glitches.',
        options: [
            {
                id: 'q6_phantom_a',
                letter: 'A',
                text: 'Check permissions for snooping apps',
                badgeColor: 'butter',
                scores: {
                    cybersecurity: 3,
                    'mobile-development': 2,
                },
            },
            {
                id: 'q6_phantom_b',
                letter: 'B',
                text: 'Inspect developer logs on your phone',
                badgeColor: 'lavender',
                scores: {
                    'mobile-development': 3,
                    'software-development': 2,
                },
            },
            {
                id: 'q6_phantom_c',
                letter: 'C',
                text: 'Test settings step-by-step to isolate it',
                badgeColor: 'mint',
                scores: {
                    'quality-assurance': 3,
                    'it-support': 2,
                },
            },
            {
                id: 'q6_phantom_d',
                letter: 'D',
                text: 'Reinstall cleanly and update software',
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
                text: 'Catching a sneaky scam before anyone got tricked',
                badgeColor: 'butter',
                scores: {
                    cybersecurity: 3,
                    'it-support': 2,
                },
            },
            {
                id: 'q8_show_d',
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
        question: 'At a 24-hour campus hackathon, which part of the prototype do you eagerly own?',
        description: 'Imagine the team huddled around whiteboards at 3:00 AM.',
        options: [
            {
                id: 'q10_hack_a',
                letter: 'A',
                text: 'Building the backend and database',
                badgeColor: 'lavender',
                scores: {
                    'software-development': 3,
                    'cloud-and-networking': 2,
                },
            },
            {
                id: 'q10_hack_b',
                letter: 'B',
                text: 'Designing clickable mobile screens',
                badgeColor: 'mint',
                scores: {
                    'ui-ux-design': 3,
                    'mobile-development': 2,
                },
            },
            {
                id: 'q10_hack_c',
                letter: 'C',
                text: 'Training an AI model to spot trends',
                badgeColor: 'butter',
                scores: {
                    'data-and-ai': 3,
                    'software-development': 2,
                },
            },
            {
                id: 'q10_hack_d',
                letter: 'D',
                text: 'Deploying cloud servers for live testing',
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
        question: 'You get a creative budget to upgrade your ultimate tech workstation. What’s your center piece?',
        description: 'What gear reflects the kind of creator you dream of becoming?',
        options: [
            {
                id: 'q11_work_a',
                letter: 'A',
                text: 'A custom Linux rig with diagnostics',
                badgeColor: 'peach',
                scores: {
                    'it-support': 3,
                    cybersecurity: 2,
                },
            },
            {
                id: 'q11_work_b',
                letter: 'B',
                text: 'High-res calibrated design monitors',
                badgeColor: 'mint',
                scores: {
                    'ui-ux-design': 3,
                    'mobile-development': 2,
                },
            },
            {
                id: 'q11_work_c',
                letter: 'C',
                text: 'A home server running cloud backups',
                badgeColor: 'butter',
                scores: {
                    'cloud-and-networking': 3,
                    'software-development': 2,
                },
            },
            {
                id: 'q11_work_d',
                letter: 'D',
                text: 'A multi-device mobile test bench',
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
        question: 'You have a free afternoon to tinker with any tech experiment. What sounds most exciting?',
        description: 'No grades, no deadlines — just pure curiosity and hands-on fun.',
        options: [
            {
                id: 'q12_tinker_a',
                letter: 'A',
                text: 'Running safe malware tests in a VM',
                badgeColor: 'butter',
                scores: {
                    cybersecurity: 3,
                    'quality-assurance': 2,
                },
            },
            {
                id: 'q12_tinker_b',
                letter: 'B',
                text: 'Analyzing transit data in Python',
                badgeColor: 'lavender',
                scores: {
                    'data-and-ai': 3,
                    'software-development': 2,
                },
            },
            {
                id: 'q12_tinker_c',
                letter: 'C',
                text: 'Stress-testing a game server with bots',
                badgeColor: 'peach',
                scores: {
                    'quality-assurance': 3,
                    'cloud-and-networking': 2,
                },
            },
            {
                id: 'q12_tinker_d',
                letter: 'D',
                text: 'Coding a personal phone home-widget',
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
        question: 'If you had a big responsibility on a team, which role fits you?',
        description: 'Every team needs people handling different important tasks.',
        options: [
            {
                id: 'q14_resp_a',
                letter: 'A',
                text: 'Guarding private accounts and keeping hackers out',
                badgeColor: 'lavender',
                scores: {
                    cybersecurity: 3,
                    'cloud-and-networking': 2,
                },
            },
            {
                id: 'q14_resp_b',
                letter: 'B',
                text: 'Keeping servers and internet online 24/7',
                badgeColor: 'mint',
                scores: {
                    'cloud-and-networking': 3,
                    cybersecurity: 2,
                },
            },
            {
                id: 'q14_resp_c',
                letter: 'C',
                text: 'Fact-checking data so the team makes smart choices',
                badgeColor: 'butter',
                scores: {
                    'data-and-ai': 3,
                    'quality-assurance': 2,
                },
            },
            {
                id: 'q14_resp_d',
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
        question: 'It’s a quiet rainy afternoon with zero meetings. Where does your focus go?',
        description: 'Think of an unhurried session where you get completely absorbed in flow.',
        options: [
            {
                id: 'q16_focus_a',
                letter: 'A',
                text: 'Optimizing backend logic and queries',
                badgeColor: 'lavender',
                scores: {
                    'software-development': 3,
                    'cloud-and-networking': 2,
                },
            },
            {
                id: 'q16_focus_b',
                letter: 'B',
                text: 'Watching user test sessions for friction',
                badgeColor: 'mint',
                scores: {
                    'ui-ux-design': 3,
                    'quality-assurance': 2,
                },
            },
            {
                id: 'q16_focus_c',
                letter: 'C',
                text: 'Auditing server logs for breach attempts',
                badgeColor: 'butter',
                scores: {
                    cybersecurity: 3,
                    'it-support': 2,
                },
            },
            {
                id: 'q16_focus_d',
                letter: 'D',
                text: 'Plotting data correlations in notebooks',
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
        question: 'An unexpected tech malfunction strikes during a live student organization event. Where are you most helpful?',
        description: 'Adrenaline is pumping and hundreds of eyes are on the stage.',
        options: [
            {
                id: 'q17_urg_a',
                letter: 'A',
                text: 'Troubleshooting presentation AV and drivers',
                badgeColor: 'peach',
                scores: {
                    'it-support': 3,
                    'ui-ux-design': 2,
                },
            },
            {
                id: 'q17_urg_b',
                letter: 'B',
                text: 'Hot-fixing the broken registration code',
                badgeColor: 'lavender',
                scores: {
                    'software-development': 3,
                    'quality-assurance': 2,
                },
            },
            {
                id: 'q17_urg_c',
                letter: 'C',
                text: 'Rerouting traffic to backup servers',
                badgeColor: 'butter',
                scores: {
                    'cloud-and-networking': 3,
                    cybersecurity: 2,
                },
            },
            {
                id: 'q17_urg_d',
                letter: 'D',
                text: 'Testing check-in forms to protect data',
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
        question: 'Which kind of feedback from a teammate gives you the biggest energy boost?',
        description: 'Notice what words make you feel genuinely valued for your unique craft.',
        options: [
            {
                id: 'q18_praise_a',
                letter: 'A',
                text: '“The app is so simple anyone can use it!”',
                badgeColor: 'mint',
                scores: {
                    'ui-ux-design': 3,
                    'mobile-development': 2,
                },
            },
            {
                id: 'q18_praise_b',
                letter: 'B',
                text: '“You prevented a major security breach!”',
                badgeColor: 'butter',
                scores: {
                    cybersecurity: 3,
                    'cloud-and-networking': 2,
                },
            },
            {
                id: 'q18_praise_c',
                letter: 'C',
                text: '“Your bug report helped us fix it instantly!”',
                badgeColor: 'peach',
                scores: {
                    'quality-assurance': 3,
                    'software-development': 2,
                },
            },
            {
                id: 'q18_praise_d',
                letter: 'D',
                text: '“Your data charts convinced the team!”',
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
        question: 'What tech superpower would you love to master?',
        description: 'Fast-forward a few years — what skill would make you feel unstoppable?',
        options: [
            {
                id: 'q21_pwr_a',
                letter: 'A',
                text: 'The Digital Guardian: Finding weaknesses and protecting privacy',
                badgeColor: 'lavender',
                scores: {
                    cybersecurity: 3,
                    'it-support': 2,
                },
            },
            {
                id: 'q21_pwr_b',
                letter: 'B',
                text: 'The Insight Finder: Turning messy data into smart forecasts',
                badgeColor: 'mint',
                scores: {
                    'data-and-ai': 3,
                    cybersecurity: 2,
                },
            },
            {
                id: 'q21_pwr_c',
                letter: 'C',
                text: 'The App Creator: Building smooth apps millions use daily',
                badgeColor: 'butter',
                scores: {
                    'mobile-development': 3,
                    'data-and-ai': 2,
                },
            },
            {
                id: 'q21_pwr_d',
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
    {
        id: 'q22_society_problem',
        number: 22,
        dimension: 'Real-World Impact',
        question: 'If you could solve one big real-world problem with technology, which one calls to you?',
        description: 'What kind of difference would you want your daily work to make in the world?',
        options: [
            {
                id: 'q22_soc_a',
                letter: 'A',
                text: 'Protecting families from identity theft',
                badgeColor: 'butter',
                scores: {
                    cybersecurity: 3,
                    'it-support': 2,
                },
            },
            {
                id: 'q22_soc_b',
                letter: 'B',
                text: 'Making apps accessible for all disabilities',
                badgeColor: 'mint',
                scores: {
                    'ui-ux-design': 3,
                    'mobile-development': 2,
                },
            },
            {
                id: 'q22_soc_c',
                letter: 'C',
                text: 'Predicting natural disasters with AI',
                badgeColor: 'lavender',
                scores: {
                    'data-and-ai': 3,
                    'software-development': 2,
                },
            },
            {
                id: 'q22_soc_d',
                letter: 'D',
                text: 'Bringing fast internet to remote areas',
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
        question: 'One year into your career, what milestone would prove you picked the right tech path?',
        description: 'Picture yourself celebrating your one-year anniversary in the industry.',
        options: [
            {
                id: 'q23_yr_a',
                letter: 'A',
                text: 'Shipping an app feature thousands tap daily',
                badgeColor: 'lavender',
                scores: {
                    'mobile-development': 3,
                    'software-development': 2,
                },
            },
            {
                id: 'q23_yr_b',
                letter: 'B',
                text: 'Being the trusted troubleshooter on call',
                badgeColor: 'peach',
                scores: {
                    'it-support': 3,
                    'cloud-and-networking': 2,
                },
            },
            {
                id: 'q23_yr_c',
                letter: 'C',
                text: 'Building automated tests that stop bugs',
                badgeColor: 'mint',
                scores: {
                    'quality-assurance': 3,
                    'software-development': 2,
                },
            },
            {
                id: 'q23_yr_d',
                letter: 'D',
                text: 'Architecting cloud systems with zero downtime',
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
        question: 'Looking back on your journey in technology, what legacy would feel most fulfilling?',
        description: 'Think about what you want your life’s work in tech to stand for.',
        options: [
            {
                id: 'q24_leg_a',
                letter: 'A',
                text: 'Building robust software engineers love',
                badgeColor: 'lavender',
                scores: {
                    'software-development': 3,
                    'cloud-and-networking': 2,
                },
            },
            {
                id: 'q24_leg_b',
                letter: 'B',
                text: 'Designing products that feel joyful to use',
                badgeColor: 'mint',
                scores: {
                    'ui-ux-design': 3,
                    'mobile-development': 2,
                },
            },
            {
                id: 'q24_leg_c',
                letter: 'C',
                text: 'Shielding hospitals and banks from cybercrime',
                badgeColor: 'butter',
                scores: {
                    cybersecurity: 3,
                    'cloud-and-networking': 2,
                },
            },
            {
                id: 'q24_leg_d',
                letter: 'D',
                text: 'Unlocking scientific breakthroughs with AI',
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
