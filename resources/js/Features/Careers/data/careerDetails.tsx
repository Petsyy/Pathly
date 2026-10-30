import { CareerId, CareerDetail } from '../types';
import { CAREER_PATHS } from './careers';

export const CAREER_DETAILS: Record<CareerId, CareerDetail> = {
    'software-development': {
        ...CAREER_PATHS.find((c) => c.id === 'software-development')!,
        description:
            'Software developers write the code behind apps and websites. You break big problems into small steps, build features, and keep improving them.',
        whatYouDo: [
            'Build and test new features',
            'Fix bugs reported by users',
            'Review code with teammates',
            'Keep projects organized with version control',
        ],
        skillsToStart: [
            'Problem solving',
            'One language (JavaScript or Python)',
            'Git basics',
            'Reading documentation',
        ],
        tools: ['VS Code', 'Git & GitHub', 'JavaScript', 'Python', 'React'],
        beginnerProjects: [
            'A personal to-do app that saves tasks in the browser',
            'A tiny weather page using a free API',
        ],
        firstSteps: [
            'Pick one language and stick with it for a month',
            'Build something small every week',
            'Put your projects on GitHub',
        ],
    },
    'mobile-development': {
        ...CAREER_PATHS.find((c) => c.id === 'mobile-development')!,
        description:
            'Mobile developers build apps for phones and tablets, caring about touch, speed, and how an app feels in your hand.',
        whatYouDo: [
            'Design and code screens for phones and tablets',
            'Make animations feel smooth and natural',
            'Test apps across different screen sizes and cameras',
            'Publish updates to app stores',
        ],
        skillsToStart: [
            'Basic programming fundamentals',
            'Layout & UI thinking',
            'Debugging on real mobile devices',
            'Understanding app life cycles',
        ],
        tools: ['Flutter', 'React Native', 'Swift', 'Kotlin', 'Xcode / Android Studio'],
        beginnerProjects: [
            'A habit tracker app with daily streaks and notifications',
            'A flashcard study app with swipe gestures',
        ],
        firstSteps: [
            'Download Android Studio or Xcode to explore device simulators',
            'Build a 1-screen interactive counter app',
            'Run your app directly on your personal phone',
        ],
    },
    cybersecurity: {
        ...CAREER_PATHS.find((c) => c.id === 'cybersecurity')!,
        description:
            'Cybersecurity specialists find weak spots before attackers do, watch for suspicious activity, and help teams stay safe.',
        whatYouDo: [
            'Scan systems for vulnerabilities and misconfigurations',
            'Monitor alerts for unusual network behavior',
            'Teach teammates safe password and phishing prevention practices',
            'Investigate and patch security incidents',
        ],
        skillsToStart: [
            'Curiosity & investigative mindset',
            'Networking basics (IP addresses, ports, DNS)',
            'Linux command line essentials',
            'Basic web security fundamentals',
        ],
        tools: ['Wireshark', 'Linux Terminal', 'Nmap', 'Burp Suite', 'VirtualBox'],
        beginnerProjects: [
            'Complete a beginner capture-the-flag room on TryHackMe',
            'Audit your home Wi-Fi and create a network security checklist',
        ],
        firstSteps: [
            'Create a free account on TryHackMe or OverTheWire',
            'Learn the top 10 basic Linux terminal commands',
            'Understand how HTTPS encrypts website data',
        ],
    },
    'data-and-ai': {
        ...CAREER_PATHS.find((c) => c.id === 'data-and-ai')!,
        description:
            'Data analysts and AI developers find stories hidden in numbers, create predictive models, and teach machines to learn.',
        whatYouDo: [
            'Clean raw datasets to remove errors and missing values',
            'Build visual charts and dashboards that answer business questions',
            'Train and test machine learning models',
            'Explain insights clearly to non-technical teammates',
        ],
        skillsToStart: [
            'Python basics (variables, loops, functions)',
            'Spreadsheets & SQL query fundamentals',
            'Data visualization techniques',
            'Curiosity for statistics and patterns',
        ],
        tools: ['Python', 'Pandas', 'Jupyter Notebooks', 'SQL', 'Tableau / PowerBI'],
        beginnerProjects: [
            'A movie or music recommendation script based on user ratings',
            'An interactive dashboard analyzing your favorite Spotify playlist',
        ],
        firstSteps: [
            'Install Jupyter Notebook or use Google Colab in your browser',
            'Load a free dataset from Kaggle and plot three charts',
            'Write a Python script that calculates summary statistics',
        ],
    },
    'cloud-and-networking': {
        ...CAREER_PATHS.find((c) => c.id === 'cloud-and-networking')!,
        description:
            'Cloud and networking engineers set up the servers, databases, and invisible highways that keep apps fast, connected, and online 24/7.',
        whatYouDo: [
            'Configure cloud servers and automated backups',
            'Set up domain names, DNS records, and SSL certificates',
            'Monitor server performance and scale resources during traffic spikes',
            'Automate software deployments with CI/CD pipelines',
        ],
        skillsToStart: [
            'Networking basics (TCP/IP, HTTP, routing)',
            'Linux server administration',
            'Systematic troubleshooting methodology',
            'Basic scripting (Bash or Python)',
        ],
        tools: ['AWS / Cloudflare', 'Docker', 'Linux', 'Bash', 'GitHub Actions'],
        beginnerProjects: [
            'Host a simple static website on a free cloud tier with custom domain',
            'Containerize a small web app using Docker',
        ],
        firstSteps: [
            'Sign up for a free tier account on AWS, Vercel, or Render',
            'Deploy your first static HTML page to the public web',
            'Learn how to SSH into a remote Linux server',
        ],
    },
    'ui-ux-design': {
        ...CAREER_PATHS.find((c) => c.id === 'ui-ux-design')!,
        description:
            'UI/UX designers shape how apps look, feel, and make people smile. You turn confusing screens into intuitive, delightful experiences.',
        whatYouDo: [
            'Interview users to understand their frustrations and needs',
            'Sketch wireframes and build clickable interactive prototypes',
            'Create design systems with consistent typography, colors, and components',
            'Test designs with real people to spot usability issues',
        ],
        skillsToStart: [
            'User empathy & active listening',
            'Visual hierarchy & layout principles',
            'Figma component & prototyping basics',
            'Accessibility standards (contrast, font sizes)',
        ],
        tools: ['Figma', 'FigJam', 'Notion', 'Pen & Paper', 'Coolors'],
        beginnerProjects: [
            'Redesign a messy screen from your university or college portal',
            'A 3-screen mobile prototype for a community plant-swapping app',
        ],
        firstSteps: [
            'Create a free Figma account and complete a beginner UI tutorial',
            'Deconstruct 3 apps you love and analyze why their layouts work',
            'Design a simple login screen with clear focus and hover states',
        ],
    },
    'quality-assurance': {
        ...CAREER_PATHS.find((c) => c.id === 'quality-assurance')!,
        description:
            'QA engineers make sure software works before it reaches real people. You break things on purpose to protect user trust.',
        whatYouDo: [
            'Write detailed test plans and step-by-step test cases',
            'Perform exploratory testing to find edge-case glitches',
            'Write automated test scripts to verify core workflows',
            'Work closely with developers to reproduce and verify bug fixes',
        ],
        skillsToStart: [
            'Attention to detail & skepticism',
            'Structured test case writing',
            'Clear bug documentation & reproduction steps',
            'Basic automation scripting',
        ],
        tools: ['Postman', 'Chrome DevTools', 'Jira', 'Selenium / Playwright', 'GitHub'],
        beginnerProjects: [
            'Write a test plan and log 5 detailed bug reports for an open-source site',
            'Write an automated test that checks if a login form validates bad emails',
        ],
        firstSteps: [
            'Inspect network requests and console errors using Chrome DevTools',
            'Practice writing a bug report: Expected vs Actual vs Steps to reproduce',
            'Test a popular website on mobile vs desktop to find discrepancies',
        ],
    },
    'it-support': {
        ...CAREER_PATHS.find((c) => c.id === 'it-support')!,
        description:
            'IT support specialists help people get unstuck and keep their tech happy. You are the friendly face that saves the day when things go wrong.',
        whatYouDo: [
            'Diagnose computer, printer, and software issues',
            'Set up laptops, user accounts, and security permissions for new hires',
            'Troubleshoot local Wi-Fi, Ethernet, and VPN connectivity problems',
            'Write beginner-friendly guides to help people solve common issues',
        ],
        skillsToStart: [
            'Hardware & OS fundamentals (Windows, macOS, Linux)',
            'Empathetic listening and patient communication',
            'Step-by-step root-cause troubleshooting',
            'Basic command prompt / terminal navigation',
        ],
        tools: ['Windows PowerShell', 'TeamViewer / AnyDesk', 'ServiceNow / Zendesk', 'Ping & Traceroute', 'BIOS Setup'],
        beginnerProjects: [
            'Set up a dual-boot or virtual machine running Linux on your PC',
            'Create a step-by-step troubleshooting guide for home Wi-Fi issues',
        ],
        firstSteps: [
            'Learn common network diagnostic commands: ping, ipconfig, traceroute',
            'Disassemble an old desktop or inspect components inside a PC case',
            'Practice explaining a technical concept to a non-technical family member',
        ],
    },
};

export function getCareerDetailBySlug(slug: string): CareerDetail | undefined {
    return Object.values(CAREER_DETAILS).find(
        (career) => career.slug === slug || career.id === slug,
    );
}

