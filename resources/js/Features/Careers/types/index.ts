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

export interface CareerDetail extends CareerPath {
    whatYouDo: string[];
    skillsToStart: string[];
    tools: string[];
    beginnerProjects: string[];
    firstSteps: string[];
}

