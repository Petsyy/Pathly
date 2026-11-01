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
                text: 'Trace IP routes, reset DNS, and reboot routers to restore connectivity',
                badgeColor: 'butter',
                scores: {
                    'cloud-and-networking': 3,
                    'it-support': 2,
                },
            },
            {
                id: 'q4_wifi_b',
                letter: 'B',
                text: 'Hotspot your phone and guide panicked classmates step-by-step',
                badgeColor: 'peach',
                scores: {
                    'it-support': 3,
                    'ui-ux-design': 2,
                },
            },
            {
                id: 'q4_wifi_c',
                letter: 'C',
                text: 'Investigate if it was a deliberate network overload or security attack',
                badgeColor: 'lavender',
                scores: {
                    cybersecurity: 3,
                    'cloud-and-networking': 2,
                },
            },
            {
                id: 'q4_wifi_d',
                letter: 'D',
                text: 'Check the exam site’s error logs to see if submissions got saved',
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
                text: 'Redesign the layout, menus, and labels so it’s effortless to navigate',
                badgeColor: 'mint',
                scores: {
                    'ui-ux-design': 3,
                    'mobile-development': 2,
                },
            },
            {
                id: 'q5_messy_b',
                letter: 'B',
                text: 'Write automated scripts to clean, format, and organize raw records',
                badgeColor: 'lavender',
                scores: {
                    'data-and-ai': 3,
                    'software-development': 2,
                },
            },
            {
                id: 'q5_messy_c',
                letter: 'C',
                text: 'Click through every link and button to document exactly what’s broken',
                badgeColor: 'butter',
                scores: {
                    'quality-assurance': 3,
                    'software-development': 2,
                },
            },
            {
                id: 'q5_messy_d',
                letter: 'D',
                text: 'Refactor components and optimize code so it loads twice as fast',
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
                text: 'Check running background permissions to see if an app is snooping on data',
                badgeColor: 'butter',
                scores: {
                    cybersecurity: 3,
                    'mobile-development': 2,
                },
            },
            {
                id: 'q6_phantom_b',
                letter: 'B',
                text: 'Connect the phone to developer logs to inspect app background threads',
                badgeColor: 'lavender',
                scores: {
                    'mobile-development': 3,
                    'software-development': 2,
                },
            },
            {
                id: 'q6_phantom_c',
                letter: 'C',
                text: 'Systematically toggle settings and reproduce test steps to pinpoint it',
                badgeColor: 'mint',
                scores: {
                    'quality-assurance': 3,
                    'it-support': 2,
                },
            },
            {
                id: 'q6_phantom_d',
                letter: 'D',
                text: 'Clean cache, verify system update packages, and reinstall cleanly',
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
                text: 'Building the core backend API and database schemas',
                badgeColor: 'lavender',
                scores: {
                    'software-development': 3,
                    'cloud-and-networking': 2,
                },
            },
            {
                id: 'q10_hack_b',
                letter: 'B',
                text: 'Designing clickable mobile wireframes with beautiful animations',
                badgeColor: 'mint',
                scores: {
                    'ui-ux-design': 3,
                    'mobile-development': 2,
                },
            },
            {
                id: 'q10_hack_c',
                letter: 'C',
                text: 'Training an AI model to detect patterns in student survey data',
                badgeColor: 'butter',
                scores: {
                    'data-and-ai': 3,
                    'software-development': 2,
                },
            },
            {
                id: 'q10_hack_d',
                letter: 'D',
                text: 'Automating cloud hosting and CI/CD so judges test a live domain',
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
                text: 'A dual-boot powerhouse rig with custom Linux partitions and diagnostics',
                badgeColor: 'peach',
                scores: {
                    'it-support': 3,
                    cybersecurity: 2,
                },
            },
            {
                id: 'q11_work_b',
                letter: 'B',
                text: 'Color-calibrated high-res displays optimized for Figma and prototyping',
                badgeColor: 'mint',
                scores: {
                    'ui-ux-design': 3,
                    'mobile-development': 2,
                },
            },
            {
                id: 'q11_work_c',
                letter: 'C',
                text: 'A quiet rack server running Docker containers and private cloud backups',
                badgeColor: 'butter',
                scores: {
                    'cloud-and-networking': 3,
                    'software-development': 2,
                },
            },
            {
                id: 'q11_work_d',
                letter: 'D',
                text: 'A mobile test bench with multiple phones to test gestures and camera feeds',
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
                text: 'Setting up an isolated virtual machine to see how malware behaves safely',
                badgeColor: 'butter',
                scores: {
                    cybersecurity: 3,
                    'quality-assurance': 2,
                },
            },
            {
                id: 'q12_tinker_b',
                letter: 'B',
                text: 'Feeding public transport data into Python to find the fastest travel routes',
                badgeColor: 'lavender',
                scores: {
                    'data-and-ai': 3,
                    'software-development': 2,
                },
            },
            {
                id: 'q12_tinker_c',
                letter: 'C',
                text: 'Stress-testing a game server with 1,000 simulated bots to see where it breaks',
                badgeColor: 'peach',
                scores: {
                    'quality-assurance': 3,
                    'cloud-and-networking': 2,
                },
            },
            {
                id: 'q12_tinker_d',
                letter: 'D',
                text: 'Crafting a custom weather widget that updates seamlessly on your phone',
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
                text: 'Tuning backend endpoints and logic to shave milliseconds off response times',
                badgeColor: 'lavender',
                scores: {
                    'software-development': 3,
                    'cloud-and-networking': 2,
                },
            },
            {
                id: 'q16_focus_b',
                letter: 'B',
                text: 'Watching recorded screen sessions to understand where users get confused',
                badgeColor: 'mint',
                scores: {
                    'ui-ux-design': 3,
                    'quality-assurance': 2,
                },
            },
            {
                id: 'q16_focus_c',
                letter: 'C',
                text: 'Auditing server authentication records to spot unusual login patterns',
                badgeColor: 'butter',
                scores: {
                    cybersecurity: 3,
                    'it-support': 2,
                },
            },
            {
                id: 'q16_focus_d',
                letter: 'D',
                text: 'Cleaning raw datasets and plotting correlation charts in Jupyter notebooks',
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
                text: 'Quickly testing presentation inputs, cables, and audio drivers to get it working',
                badgeColor: 'peach',
                scores: {
                    'it-support': 3,
                    'ui-ux-design': 2,
                },
            },
            {
                id: 'q17_urg_b',
                letter: 'B',
                text: 'Hot-fixing the registration script that’s failing to accept new student names',
                badgeColor: 'lavender',
                scores: {
                    'software-development': 3,
                    'quality-assurance': 2,
                },
            },
            {
                id: 'q17_urg_c',
                letter: 'C',
                text: 'Rerouting domain traffic to a backup server so the live stream stays online',
                badgeColor: 'butter',
                scores: {
                    'cloud-and-networking': 3,
                    cybersecurity: 2,
                },
            },
            {
                id: 'q17_urg_d',
                letter: 'D',
                text: 'Testing edge cases on mobile forms to make sure check-in records aren’t lost',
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
                text: '“The app feels so natural and intuitive, our grandma used it with zero help!”',
                badgeColor: 'mint',
                scores: {
                    'ui-ux-design': 3,
                    'mobile-development': 2,
                },
            },
            {
                id: 'q18_praise_b',
                letter: 'B',
                text: '“You caught a massive security flaw that would have exposed student records!”',
                badgeColor: 'butter',
                scores: {
                    cybersecurity: 3,
                    'cloud-and-networking': 2,
                },
            },
            {
                id: 'q18_praise_c',
                letter: 'C',
                text: '“Your bug report was so precise and reproducible, we patched it in 20 minutes!”',
                badgeColor: 'peach',
                scores: {
                    'quality-assurance': 3,
                    'software-development': 2,
                },
            },
            {
                id: 'q18_praise_d',
                letter: 'D',
                text: '“Your predictive chart gave the committee the exact numbers to win the grant!”',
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
                text: 'Protecting everyday people from identity theft, scams, and digital fraud',
                badgeColor: 'butter',
                scores: {
                    cybersecurity: 3,
                    'it-support': 2,
                },
            },
            {
                id: 'q22_soc_b',
                letter: 'B',
                text: 'Building accessible software so people with visual or physical challenges can use any app',
                badgeColor: 'mint',
                scores: {
                    'ui-ux-design': 3,
                    'mobile-development': 2,
                },
            },
            {
                id: 'q22_soc_c',
                letter: 'C',
                text: 'Predicting natural disasters and disease patterns using intelligent data models',
                badgeColor: 'lavender',
                scores: {
                    'data-and-ai': 3,
                    'software-development': 2,
                },
            },
            {
                id: 'q22_soc_d',
                letter: 'D',
                text: 'Connecting remote communities with fast, affordable, and unbreakable internet infrastructure',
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
                text: 'Shipping a core mobile feature that thousands of people tap every morning on their commute',
                badgeColor: 'lavender',
                scores: {
                    'mobile-development': 3,
                    'software-development': 2,
                },
            },
            {
                id: 'q23_yr_b',
                letter: 'B',
                text: 'Becoming the calm, trusted troubleshooter everyone turns to when complex devices fail',
                badgeColor: 'peach',
                scores: {
                    'it-support': 3,
                    'cloud-and-networking': 2,
                },
            },
            {
                id: 'q23_yr_c',
                letter: 'C',
                text: 'Designing automated end-to-end test suites that catch 99% of bugs before release',
                badgeColor: 'mint',
                scores: {
                    'quality-assurance': 3,
                    'software-development': 2,
                },
            },
            {
                id: 'q23_yr_d',
                letter: 'D',
                text: 'Architecting cloud servers that effortlessly absorbed a viral traffic explosion without a hiccup',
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
                text: 'Building robust, elegant digital software engines that other engineers love building on',
                badgeColor: 'lavender',
                scores: {
                    'software-development': 3,
                    'cloud-and-networking': 2,
                },
            },
            {
                id: 'q24_leg_b',
                letter: 'B',
                text: 'Designing apps that made technology feel genuinely warm, human, and joyful to use',
                badgeColor: 'mint',
                scores: {
                    'ui-ux-design': 3,
                    'mobile-development': 2,
                },
            },
            {
                id: 'q24_leg_c',
                letter: 'C',
                text: 'Keeping critical digital infrastructure, hospitals, and bank savings shielded from attackers',
                badgeColor: 'butter',
                scores: {
                    cybersecurity: 3,
                    'cloud-and-networking': 2,
                },
            },
            {
                id: 'q24_leg_d',
                letter: 'D',
                text: 'Powering scientific discoveries and smarter medical diagnosis with ethical AI algorithms',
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
