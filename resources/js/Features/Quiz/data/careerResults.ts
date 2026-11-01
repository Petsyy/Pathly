import { CareerId } from "@/Features/Careers/types";

export interface CareerResultDetail {
    whyMatch: string;
    description: string;
    skills: string[];
    starterProject: string;
}

export const CAREER_RESULT_DETAILS: Record<CareerId, CareerResultDetail> = {
    "cloud-and-networking": {
        whyMatch:
            "You like seeing how systems connect and keeping things running.",
        description:
            "Cloud and networking engineers set up the servers and connections that keep apps online, fast, and reliable.",
        skills: ["Networking basics", "Linux", "Systematic troubleshooting"],
        starterProject: "Host a simple website on a free cloud tier",
    },
    "mobile-development": {
        whyMatch:
            "You enjoy building things people can hold and use on the go.",
        description:
            "Mobile developers build apps for phones and tablets, caring about touch, speed, and how an app feels in your hand.",
        skills: [
            "Basic programming",
            "Layout thinking",
            "Debugging on devices",
        ],
        starterProject: "A habit tracker app with streaks",
    },
    cybersecurity: {
        whyMatch: "You like solving puzzles and thinking a step ahead.",
        description:
            "Cybersecurity specialists find weak spots before attackers do, watch for suspicious activity, and help teams stay safe.",
        skills: ["Curiosity", "Networking basics", "Linux command line"],
        starterProject: "Complete a beginner capture-the-flag room",
    },
    "software-development": {
        whyMatch:
            "You love turning ideas into working code and building apps from scratch.",
        description:
            "Software developers write the logic, features, and systems behind the websites, apps, and digital tools people rely on every day.",
        skills: ["JavaScript basics", "HTML & CSS", "Problem solving"],
        starterProject: "Build a personal portfolio or interactive web app",
    },
    "data-and-ai": {
        whyMatch:
            "You are fascinated by finding patterns and teaching machines to learn.",
        description:
            "Data analysts and AI developers sift through numbers, spot hidden trends, and build intelligent algorithms that power smart software.",
        skills: ["Python basics", "Data visualization", "Pattern recognition"],
        starterProject: "A simple movie or music recommendation script",
    },
    "ui-ux-design": {
        whyMatch:
            "You care deeply about how digital products look, feel, and make people smile.",
        description:
            "UI/UX designers research user needs, craft beautiful visual interfaces, and ensure apps are intuitive and accessible for everyone.",
        skills: ["Figma basics", "User empathy", "Visual layout"],
        starterProject:
            "Redesign your favorite mobile app with improved user flow",
    },
    "quality-assurance": {
        whyMatch:
            "You have an eagle eye for detail and love catching bugs before real users do.",
        description:
            "QA engineers test software rigorously, hunt for subtle flaws, and make sure products meet high standards of reliability.",
        skills: ["Attention to detail", "Test case writing", "Bug reporting"],
        starterProject:
            "Write a full test plan and find 5 bugs in an open web app",
    },
    "it-support": {
        whyMatch:
            "You enjoy solving practical tech headaches and helping real people get unstuck.",
        description:
            "IT support specialists diagnose hardware and software issues, set up reliable equipment, and keep technical operations running happily.",
        skills: [
            "OS troubleshooting",
            "Hardware basics",
            "Clear communication",
        ],
        starterProject:
            "Set up a secure home network and guest Wi-Fi from scratch",
    },
};

export function getCareerResultDetail(careerId: CareerId): CareerResultDetail {
    return (
        CAREER_RESULT_DETAILS[careerId] || {
            whyMatch:
                "Your interests and work preferences align closely with this field.",
            description:
                "Explore this specialization to learn more about entry-level roles and roadmaps.",
            skills: [
                "Foundational concepts",
                "Hands-on practice",
                "Continuous learning",
            ],
            starterProject:
                "Build a beginner project to explore the fundamentals",
        }
    );
}
