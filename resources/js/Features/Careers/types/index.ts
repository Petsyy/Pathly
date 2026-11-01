import { ReactNode } from 'react';

export type CareerId =
    | 'software-development'
    | 'mobile-development'
    | 'cybersecurity'
    | 'data-and-ai'
    | 'cloud-and-networking'
    | 'ui-ux-design'
    | 'quality-assurance'
    | 'it-support';

export type CareerColor = 'lavender' | 'peach' | 'mint' | 'butter';

export interface CareerPath {
    id: CareerId;
    slug: string;
    persona: string;
    title: string;
    description: string;
    color: CareerColor;
    tag: string;
    rotation: string;
    icon: ReactNode;
}

export interface CareerTrack {
    title: string;
    roleName: string;
    badge: string;
    tagline: string;
    focus: string;
    sampleStack: string[];
    color: 'lavender' | 'mint' | 'butter' | 'peach';
    internshipRoles?: string[];
    entryJobRoles?: string[];
}

export interface FreeLearningResource {
    title: string;
    provider: string;
    url: string;
    type: 'Course' | 'Interactive' | 'Hands-on Lab' | 'Documentation' | 'Wargame';
    timeEstimate: string;
    description: string;
    tag: string;
    color?: 'butter' | 'mint' | 'lavender' | 'peach';
}

export interface CareerDetail extends CareerPath {
    whatYouDo: string[];
    skillsToStart: string[];
    tools: string[];
    beginnerProjects: string[];
    firstSteps: string[];
    tracks?: CareerTrack[];
    entryRoles?: string[];
    freeResources?: FreeLearningResource[];
}

