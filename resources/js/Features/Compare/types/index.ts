import { CareerId } from '@/Features/Careers/types';

export type CodingIntensity = 'Heavy' | 'Moderate' | 'Light to None' | 'Scripting';
export type MathLogicDemand = 'High' | 'Moderate' | 'Low';
export type BeginnerDifficulty = 'Gentle' | 'Moderate' | 'Steep';

export interface CareerComparisonProfile {
    id: CareerId;
    slug: string;
    persona: string;
    title: string;
    color: 'lavender' | 'peach' | 'mint' | 'butter';
    tag: string;
    oneLiner: string;
    codingIntensity: {
        level: CodingIntensity;
        detail: string;
    };
    dailyFocus: string;
    mathLogic: {
        level: MathLogicDemand;
        detail: string;
    };
    collaborationStyle: string;
    superpower: string;
    bestForYouIf: string[];
    starterProject: {
        title: string;
        description: string;
    };
    primaryTools: string[];
    entryDifficulty: {
        level: BeginnerDifficulty;
        detail: string;
    };
}

export interface ComparisonPairing {
    title: string;
    career1: CareerId;
    career2: CareerId;
    teaser: string;
}

