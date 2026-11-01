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
        tracks: [
            {
                title: 'Frontend Development',
                roleName: 'Frontend Developer',
                badge: 'Visual & Interactive',
                tagline: 'Crafting the screens, buttons, and layouts users see and tap',
                focus: 'Turns visual designs into interactive code, manages UI state, and ensures the website feels fast and responsive on every screen size.',
                sampleStack: ['HTML & CSS', 'JavaScript / TypeScript', 'React / Vue', 'Tailwind CSS'],
                color: 'lavender',
            },
            {
                title: 'Backend Development',
                roleName: 'Backend Developer',
                badge: 'Logic & Data Engine',
                tagline: 'Building the servers, databases, and APIs behind the scenes',
                focus: 'Handles data flow, writes business logic, connects databases, secures user authentication, and makes sure the system handles traffic reliably.',
                sampleStack: ['PHP (Laravel)', 'Node.js', 'Python', 'PostgreSQL / MySQL', 'REST APIs'],
                color: 'mint',
            },
            {
                title: 'Full-Stack Development',
                roleName: 'Full-Stack Developer',
                badge: 'End-to-End Creator',
                tagline: 'Bridging user interfaces with server databases from start to finish',
                focus: 'Possesses the superpower to build an entire working web application from scratch, understanding both the client experience and server architecture.',
                sampleStack: ['TypeScript', 'Inertia / Next.js', 'Laravel / Express', 'Database & Git'],
                color: 'butter',
            },
        ],
        entryRoles: [
            'Junior Frontend Developer',
            'Junior Backend Developer',
            'Junior Web Developer',
            'Associate Software Engineer',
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
        tracks: [
            {
                title: 'Cross-Platform Apps',
                roleName: 'Cross-Platform Developer',
                badge: 'One Codebase, Two Stores',
                tagline: 'Building apps that run seamlessly on both Android and iOS from a single codebase',
                focus: 'Uses modern reactive frameworks to deliver native-quality mobile experiences on Google Play and Apple App Store simultaneously.',
                sampleStack: ['React Native', 'Flutter', 'TypeScript / Dart', 'Mobile APIs'],
                color: 'peach',
            },
            {
                title: 'Native Android',
                roleName: 'Android Developer',
                badge: 'Google Ecosystem',
                tagline: 'Tapping deep into Android device hardware, cameras, and system notifications',
                focus: 'Builds tailored Android applications utilizing native components and modern Material 3 design guidelines.',
                sampleStack: ['Kotlin', 'Jetpack Compose', 'Android Studio', 'Gradle'],
                color: 'mint',
            },
            {
                title: 'Native iOS',
                roleName: 'iOS Developer',
                badge: 'Apple Ecosystem',
                tagline: 'Delivering fluid, haptic, and elegant experiences for iPhones and iPads',
                focus: 'Builds smooth iOS apps adhering to Apple Human Interface Guidelines and memory performance standards.',
                sampleStack: ['Swift', 'SwiftUI', 'Xcode', 'TestFlight'],
                color: 'lavender',
            },
        ],
        entryRoles: [
            'Junior Mobile Developer',
            'Junior Android App Developer',
            'Junior iOS App Developer',
            'Junior React Native / Flutter Developer',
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
        tracks: [
            {
                title: 'Defensive Security (Blue Team)',
                roleName: 'SOC Analyst',
                badge: 'Shield & Guardian',
                tagline: 'Monitoring systems 24/7 to catch and stop attackers before damage is done',
                focus: 'Analyzes security logs, identifies suspicious intrusions, and helps teams quickly isolate and patch compromised systems.',
                sampleStack: ['SIEM (Splunk)', 'Wireshark', 'Firewalls', 'Incident Response'],
                color: 'butter',
            },
            {
                title: 'Offensive Security (Red Team)',
                roleName: 'Penetration Tester',
                badge: 'Ethical Hacker',
                tagline: 'Simulating real-world hacker attacks to find weak spots before criminals do',
                focus: 'Performs authorized vulnerability scans and tests web apps and networks to prove security flaws exist.',
                sampleStack: ['Burp Suite', 'Kali Linux', 'Metasploit', 'Nmap'],
                color: 'lavender',
            },
            {
                title: 'Security Compliance & GRC',
                roleName: 'Security Compliance Associate',
                badge: 'Policies & Standards',
                tagline: 'Ensuring student and company data follows privacy laws and industry security rules',
                focus: 'Audits safety policies, creates training against phishing scams, and ensures compliance with data protection laws.',
                sampleStack: ['ISO 27001', 'NIST Framework', 'Security Auditing', 'Risk Assessment'],
                color: 'mint',
            },
        ],
        entryRoles: [
            'Junior SOC Analyst',
            'Information Security Associate',
            'Junior Penetration Tester',
            'Cybersecurity Operations Trainee',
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
        tracks: [
            {
                title: 'Data Analytics & BI',
                roleName: 'Data Analyst',
                badge: 'Storyteller with Data',
                tagline: 'Transforming messy spreadsheets and tables into charts that drive decisions',
                focus: 'Writes database queries, cleans data anomalies, and creates interactive dashboards that answer business questions.',
                sampleStack: ['SQL', 'Tableau / Power BI', 'Excel & Spreadsheets', 'Python'],
                color: 'mint',
            },
            {
                title: 'Data Engineering',
                roleName: 'Data Engineer',
                badge: 'Data Pipeline Builder',
                tagline: 'Building the plumbing that routes massive amounts of data reliably every second',
                focus: 'Designs automated data pipelines (ETL), sets up data warehouses, and ensures clean data reaches analysts without delay.',
                sampleStack: ['Python', 'PostgreSQL / BigQuery', 'Apache Spark', 'Docker'],
                color: 'lavender',
            },
            {
                title: 'Machine Learning & AI',
                roleName: 'Machine Learning Engineer',
                badge: 'Pattern Learner',
                tagline: 'Teaching computers to recognize patterns, predict outcomes, and generate content',
                focus: 'Trains machine learning algorithms on datasets, evaluates model accuracy, and deploys intelligent predictions into software.',
                sampleStack: ['Python', 'PyTorch / TensorFlow', 'Scikit-learn', 'Jupyter Notebooks'],
                color: 'peach',
            },
        ],
        entryRoles: [
            'Junior Data Analyst',
            'Business Intelligence Associate',
            'Junior Data Engineer',
            'Associate Machine Learning Developer',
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
        tracks: [
            {
                title: 'Cloud & DevOps Engineering',
                roleName: 'Cloud / DevOps Associate',
                badge: 'Automation & Uptime',
                tagline: 'Automating deployments and managing scalable servers in AWS, Google Cloud, or Azure',
                focus: 'Containerizes applications, configures CI/CD automation pipelines, and ensures web services stay online under heavy traffic spikes.',
                sampleStack: ['AWS / Cloudflare', 'Docker', 'GitHub Actions', 'Linux & Bash'],
                color: 'lavender',
            },
            {
                title: 'Network Administration',
                roleName: 'Network Administrator',
                badge: 'Digital Highways',
                tagline: 'Designing and maintaining physical and virtual computer networks that connect everything',
                focus: 'Configures routers, switches, subnets, and VPNs to keep campuses and offices reliably and securely connected.',
                sampleStack: ['Cisco iOS / NetAcad', 'Wireshark', 'TCP/IP & DNS', 'Firewall Rules'],
                color: 'mint',
            },
        ],
        entryRoles: [
            'Junior Cloud Engineer',
            'DevOps Associate',
            'Network Support Specialist',
            'Junior Systems Administrator',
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
        tracks: [
            {
                title: 'User Interface (UI) Design',
                roleName: 'UI Designer',
                badge: 'Visual Craft & Systems',
                tagline: 'Designing the colors, typography, micro-interactions, and visual beauty of apps',
                focus: 'Creates reusable design systems in Figma, perfects layout spacing, and hands off pixel-perfect specs to developers.',
                sampleStack: ['Figma Components', 'Design Systems', 'Typography & Color', 'Prototyping'],
                color: 'peach',
            },
            {
                title: 'User Experience (UX) Research',
                roleName: 'UX Researcher',
                badge: 'User Advocate',
                tagline: 'Investigating how real people interact with software and uncovering pain points',
                focus: 'Conducts user interviews, runs usability tests, maps user journeys, and validates concepts before code gets written.',
                sampleStack: ['FigJam / Miro', 'User Interviews', 'Wireframing', 'Usability Testing'],
                color: 'butter',
            },
        ],
        entryRoles: [
            'Junior UI Designer',
            'Junior UX Designer',
            'Associate Product Designer',
            'UX Research Intern',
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
        tracks: [
            {
                title: 'Manual & Exploratory QA',
                roleName: 'Manual QA Tester',
                badge: 'Eagle-Eyed Inspector',
                tagline: 'Testing apps from a user perspective and writing clear reproduction steps for bugs',
                focus: 'Writes structured test cases, verifies acceptance criteria, and tests edge cases across different browsers and devices.',
                sampleStack: ['Test Case Writing', 'Postman API Testing', 'Jira / Trello', 'Chrome DevTools'],
                color: 'butter',
            },
            {
                title: 'QA Automation',
                roleName: 'QA Automation Engineer',
                badge: 'Automated Test Builder',
                tagline: 'Writing code that automatically tests software thousands of times faster than humans',
                focus: 'Builds end-to-end automated test suites that run automatically whenever new code is pushed to production.',
                sampleStack: ['Playwright / Cypress', 'Selenium', 'JavaScript / Python', 'CI/CD Pipelines'],
                color: 'lavender',
            },
        ],
        entryRoles: [
            'Junior QA Tester',
            'Associate Test Engineer',
            'QA Automation Trainee',
            'Software Quality Analyst',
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
        tracks: [
            {
                title: 'Helpdesk & Client Support',
                roleName: 'Helpdesk Technician',
                badge: 'Tech Rescue & Helper',
                tagline: 'Solving daily hardware, software, and login problems for students and employees',
                focus: 'Diagnoses operating system errors, configures laptops, fixes printing issues, and provides patient technical guidance.',
                sampleStack: ['Windows & macOS', 'Remote Desktop (TeamViewer)', 'Ticketing Systems', 'Hardware Setup'],
                color: 'mint',
            },
            {
                title: 'Systems & IT Operations',
                roleName: 'IT Operations Associate',
                badge: 'Fleet & Access Manager',
                tagline: 'Managing user accounts, software licenses, and device fleets across an entire company',
                focus: 'Configures Active Directory / Google Workspace accounts, manages security permissions, and automates device rollouts.',
                sampleStack: ['Active Directory', 'PowerShell', 'Google Workspace Admin', 'MDM Solutions'],
                color: 'lavender',
            },
        ],
        entryRoles: [
            'Helpdesk Support Technician',
            'Desktop Support Specialist',
            'IT Support Associate',
            'Technical Support Representative',
        ],
    },
};

export function getCareerDetailBySlug(slug: string): CareerDetail | undefined {
    return Object.values(CAREER_DETAILS).find(
        (career) => career.slug === slug || career.id === slug,
    );
}

