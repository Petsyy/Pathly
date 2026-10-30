import { CareerId } from '@/Features/Careers/types';
import { CareerComparisonProfile, ComparisonPairing } from '../types';

export const CAREER_COMPARISON_PROFILES: Record<CareerId, CareerComparisonProfile> = {
    'software-development': {
        id: 'software-development',
        slug: 'software-development',
        persona: 'CODE CREATOR',
        title: 'Software Development',
        color: 'lavender',
        tag: '</>',
        oneLiner: 'Turn ideas into websites, desktop applications, and backend systems.',
        codingIntensity: {
            level: 'Heavy',
            detail: '80% of daily work involves reading, writing, and debugging code.',
        },
        dailyFocus: 'Translating product features into logic, connecting databases, and fixing application bugs.',
        mathLogic: {
            level: 'High',
            detail: 'Strong algorithmic logic, data structures, and conditional problem-solving.',
        },
        collaborationStyle: 'Collaborates with designers on UI, product managers on requirements, and teammates on code reviews.',
        superpower: 'Building interactive digital products from an empty screen.',
        bestForYouIf: [
            'You love seeing code run and instantly produce a working result.',
            'You enjoy breaking large puzzles down into step-by-step logic.',
            'You are patient when troubleshooting errors and compiler warnings.',
        ],
        starterProject: {
            title: 'Interactive To-Do & Note Tracker',
            description: 'Build a browser-based app with JavaScript that saves and filters tasks locally.',
        },
        primaryTools: ['VS Code', 'Git & GitHub', 'JavaScript / TypeScript', 'Python', 'React'],
        entryDifficulty: {
            level: 'Moderate',
            detail: 'Quick to start with HTML/CSS, but mastering programming fundamentals takes dedicated practice.',
        },
    },

    'mobile-development': {
        id: 'mobile-development',
        slug: 'mobile-development',
        persona: 'POCKET BUILDER',
        title: 'Mobile Development',
        color: 'peach',
        tag: 'Aa',
        oneLiner: 'Build responsive apps that live directly on phones and tablets in users’ pockets.',
        codingIntensity: {
            level: 'Heavy',
            detail: 'Writes mobile-specific code focusing on touch interaction and device APIs.',
        },
        dailyFocus: 'Creating responsive screens, handling touch gestures, offline mode, and device cameras/sensors.',
        mathLogic: {
            level: 'Moderate',
            detail: 'Focuses on state management, view hierarchies, and responsive layout calculations.',
        },
        collaborationStyle: 'Works closely with UI designers for touch guidelines and backend engineers for mobile APIs.',
        superpower: 'Putting an application directly into someone’s hands anywhere in the world.',
        bestForYouIf: [
            'You love smartphones and pay attention to how smooth mobile apps feel.',
            'You want to test your creations on your own personal device.',
            'You enjoy tactile, gesture-driven user experiences.',
        ],
        starterProject: {
            title: 'Personal Habit Tracker App',
            description: 'Create a Flutter or React Native mobile screen with streaks and swipe-to-complete.',
        },
        primaryTools: ['Flutter', 'React Native', 'Swift', 'Kotlin', 'Android Studio / Xcode'],
        entryDifficulty: {
            level: 'Moderate',
            detail: 'Cross-platform frameworks like Flutter or React Native make getting started very approachable.',
        },
    },

    cybersecurity: {
        id: 'cybersecurity',
        slug: 'cybersecurity',
        persona: 'PUZZLE GUARDIAN',
        title: 'Cybersecurity',
        color: 'mint',
        tag: '#',
        oneLiner: 'Safeguard systems, networks, applications, and sensitive user data from digital threats.',
        codingIntensity: {
            level: 'Scripting',
            detail: 'Primarily uses Python/Bash scripts to automate scans, analyze logs, and test defenses.',
        },
        dailyFocus: 'Auditing vulnerabilities, analyzing suspicious traffic, setting up firewalls, and security policies.',
        mathLogic: {
            level: 'High',
            detail: 'Deep deductive reasoning, understanding encryption math, and anticipating attacker moves.',
        },
        collaborationStyle: 'Partners with IT admins, developers, and compliance teams to ensure safe security protocols.',
        superpower: 'Thinking like an adversary to protect people and critical infrastructure.',
        bestForYouIf: [
            'You love digital puzzles, mystery-solving, and finding hidden loopholes.',
            'You are naturally observant and care deeply about privacy and defense.',
            'You enjoy understanding how networks and operating systems communicate.',
        ],
        starterProject: {
            title: 'Beginner Capture-The-Flag (CTF) Challenge',
            description: 'Complete introductory rooms on OverTheWire or TryHackMe to practice Linux command line security.',
        },
        primaryTools: ['Wireshark', 'Linux Terminal', 'Nmap', 'Burp Suite', 'Python scripts'],
        entryDifficulty: {
            level: 'Steep',
            detail: 'Requires understanding networking and operating systems before advanced security concepts click.',
        },
    },

    'data-and-ai': {
        id: 'data-and-ai',
        slug: 'data-and-ai',
        persona: 'PATTERN FINDER',
        title: 'Data and AI',
        color: 'butter',
        tag: '01',
        oneLiner: 'Uncover hidden patterns in numbers, build predictive models, and shape intelligent applications.',
        codingIntensity: {
            level: 'Moderate',
            detail: 'Writes Python and SQL scripts for data cleaning, statistical modeling, and pipeline automation.',
        },
        dailyFocus: 'Querying databases, creating clear visual charts, cleaning raw messy datasets, and training ML models.',
        mathLogic: {
            level: 'High',
            detail: 'Strong reliance on statistics, algebra, probabilities, and quantitative pattern analysis.',
        },
        collaborationStyle: 'Bridges technical teams with business stakeholders to answer questions using empirical evidence.',
        superpower: 'Transforming chaotic raw numbers into actionable decisions and predictions.',
        bestForYouIf: [
            'You enjoy statistics, graphs, spreadsheets, and answering "why" with evidence.',
            'You are fascinated by machine learning and modern artificial intelligence.',
            'You like detective work where data reveals the story.',
        ],
        starterProject: {
            title: 'Movie or Music Recommendation Explorer',
            description: 'Analyze an open dataset with Python and Pandas to visualize trends and predict ratings.',
        },
        primaryTools: ['Python', 'SQL', 'Pandas & NumPy', 'Jupyter Notebooks', 'Tableau'],
        entryDifficulty: {
            level: 'Moderate',
            detail: 'Starting with basic SQL and exploratory data analysis in Python is very friendly for beginners.',
        },
    },

    'cloud-and-networking': {
        id: 'cloud-and-networking',
        slug: 'cloud-and-networking',
        persona: 'SYSTEM BUILDER',
        title: 'Cloud and Networking',
        color: 'lavender',
        tag: '~/ ',
        oneLiner: 'Design, configure, and maintain the cloud servers and networks that keep apps online 24/7.',
        codingIntensity: {
            level: 'Scripting',
            detail: 'Configures declarative infrastructure files (YAML, Terraform) and automation scripts.',
        },
        dailyFocus: 'Provisioning cloud instances, configuring DNS & routing, monitoring uptime, and container deployments.',
        mathLogic: {
            level: 'Moderate',
            detail: 'Focuses on architectural systems thinking, subnetting math, and traffic load distribution.',
        },
        collaborationStyle: 'Enables software teams to deploy apps smoothly and pairs with security on firewall access.',
        superpower: 'Keeping the global internet backbone running smoothly and scaling under traffic spikes.',
        bestForYouIf: [
            'You find servers, IP addresses, and how the internet actually works fascinating.',
            'You enjoy automation and making complex infrastructure reliable.',
            'You want to be the backbone that allows software to run anywhere.',
        ],
        starterProject: {
            title: 'Deploy a Live Static Web Server on Cloud Tier',
            description: 'Launch a free tier cloud server, configure an Nginx web server, and attach a custom domain.',
        },
        primaryTools: ['Linux', 'Docker', 'AWS / Google Cloud', 'Terraform', 'Nginx & Bash'],
        entryDifficulty: {
            level: 'Moderate',
            detail: 'Learning basic Linux commands and spinning up your first container builds quick confidence.',
        },
    },

    'ui-ux-design': {
        id: 'ui-ux-design',
        slug: 'ui-ux-design',
        persona: 'EXPERIENCE MAKER',
        title: 'UI/UX Design',
        color: 'peach',
        tag: '✦',
        oneLiner: 'Design accessible, intuitive, and visually delightful experiences that people love using.',
        codingIntensity: {
            level: 'Light to None',
            detail: 'Zero code required, though understanding basic HTML/CSS makes team handoff smoother.',
        },
        dailyFocus: 'Conducting user interviews, sketching wireframes, designing UI components, and testing interactive prototypes.',
        mathLogic: {
            level: 'Low',
            detail: 'Relies heavily on visual hierarchy, spatial design, human empathy, and cognitive psychology.',
        },
        collaborationStyle: 'The central bridge between real end users, product managers, and software developers.',
        superpower: 'Turning confusing, stressful software into a seamless, welcoming joy to use.',
        bestForYouIf: [
            'You care about aesthetics, typography, color harmony, and visual balance.',
            'You naturally notice when an app or website is frustrating or confusing.',
            'You enjoy empathy, psychology, and understanding human habits.',
        ],
        starterProject: {
            title: 'Redesign Your Favorite Student Mobile App',
            description: 'Pick an app with a clunky feature and build an interactive 3-screen Figma prototype.',
        },
        primaryTools: ['Figma', 'FigJam', 'Pen & Paper', 'Design Systems', 'User Research'],
        entryDifficulty: {
            level: 'Gentle',
            detail: 'Extremely visual and beginner-friendly to start sketching wireframes immediately in Figma.',
        },
    },

    'quality-assurance': {
        id: 'quality-assurance',
        slug: 'quality-assurance',
        persona: 'DETAIL DETECTIVE',
        title: 'Quality Assurance (QA)',
        color: 'mint',
        tag: '✓',
        oneLiner: 'Test software thoroughly, uncover sneaky edge-case bugs, and ensure a rock-solid user experience.',
        codingIntensity: {
            level: 'Light to None',
            detail: 'Starts with manual exploratory testing; expands to test automation with Python or JavaScript.',
        },
        dailyFocus: 'Writing step-by-step test cases, trying to break new features, documenting bug reports, and verifying fixes.',
        mathLogic: {
            level: 'Moderate',
            detail: 'Systematic deduction: finding edge cases (e.g. what happens if a user submits negative numbers?).',
        },
        collaborationStyle: 'Works shoulder-to-shoulder with developers to improve code quality before release to public.',
        superpower: 'Spotting invisible defects and ensuring software never crashes unexpectedly.',
        bestForYouIf: [
            'You have keen attention to detail and notice minor glitches others miss.',
            'You enjoy finding out how things break and testing boundaries.',
            'You communicate clearly when explaining bugs or issues.',
        ],
        starterProject: {
            title: 'Comprehensive Bug Hunt Report',
            description: 'Pick an open web application, execute 10 exploratory test scenarios, and write professional bug tickets.',
        },
        primaryTools: ['Postman', 'Cypress / Playwright', 'Jira / GitHub Issues', 'Chrome DevTools'],
        entryDifficulty: {
            level: 'Gentle',
            detail: 'One of the most welcoming starting points in IT with high demand for thoughtful thinkers.',
        },
    },

    'it-support': {
        id: 'it-support',
        slug: 'it-support',
        persona: 'TECH HELPER',
        title: 'IT Support',
        color: 'butter',
        tag: '⚙',
        oneLiner: 'Troubleshoot hardware, software, user devices, and technical problems for organizations.',
        codingIntensity: {
            level: 'Light to None',
            detail: 'Relies on OS administration, hardware setups, and occasional quick automation scripts.',
        },
        dailyFocus: 'Diagnosing device glitches, configuring workstations, managing user access accounts, and printer/network fixes.',
        mathLogic: {
            level: 'Low',
            detail: 'Practical troubleshooting: isolating variables one by one to pinpoint hardware or config faults.',
        },
        collaborationStyle: 'Direct person-to-person support, answering questions patiently and explaining tech in plain words.',
        superpower: 'Saving the day when technology fails and being the trusted go-to expert.',
        bestForYouIf: [
            'You love tinkering with computer hardware, operating systems, and gadgets.',
            'You get satisfaction from helping family, friends, or coworkers fix tech issues.',
            'You are patient, approachable, and a good listener.',
        ],
        starterProject: {
            title: 'Virtual Machine Troubleshooting Lab',
            description: 'Install VirtualBox, set up Ubuntu Linux or Windows, and practice user account management.',
        },
        primaryTools: ['Command Prompt / Terminal', 'VirtualBox', 'Remote Desktop', 'Ticket Systems (Zendesk)'],
        entryDifficulty: {
            level: 'Gentle',
            detail: 'Great direct entry into tech without needing any prior programming experience.',
        },
    },
};

export const POPULAR_COMPARISONS: ComparisonPairing[] = [
    {
        title: 'Code vs Design',
        career1: 'software-development',
        career2: 'ui-ux-design',
        teaser: 'Writing code behind apps vs shaping how they look, feel, and flow.',
    },
    {
        title: 'Web & Desktop vs Mobile',
        career1: 'software-development',
        career2: 'mobile-development',
        teaser: 'Building for browsers and large screens vs mobile touch screens.',
    },
    {
        title: 'Offense/Defense vs Infrastructure',
        career1: 'cybersecurity',
        career2: 'cloud-and-networking',
        teaser: 'Protecting systems from attackers vs building and scaling servers.',
    },
    {
        title: 'Building Features vs Breaking & Testing',
        career1: 'software-development',
        career2: 'quality-assurance',
        teaser: 'Creating features from scratch vs ensuring zero bugs and glitches.',
    },
];

