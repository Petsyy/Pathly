import { CareerId } from '@/Features/Careers/types';

export interface UserLevel {
    level: number;
    title: string;
    minXp: number;
    maxXp: number | null;
    description: string;
    badgeColor: 'lavender' | 'mint' | 'butter' | 'peach';
}

export interface GamificationState {
    totalXp: number;
    completedQuiz: boolean;
    exploredCareers: CareerId[];
    completedActivities: string[];
}

export interface XpAwardEvent {
    id: string;
    amount: number;
    reason: string;
    timestamp: number;
}

export type BadgeCategory = 'all' | 'quiz' | 'exploration' | 'roadmap' | 'rank';

export type BadgeIconType =
    | 'compass'
    | 'search'
    | 'globe'
    | 'flag'
    | 'tools'
    | 'sparkle'
    | 'shield'
    | 'medal';

export interface Badge {
    id: string;
    title: string;
    description: string;
    category: Exclude<BadgeCategory, 'all'>;
    color: 'lavender' | 'mint' | 'butter' | 'peach';
    iconType: BadgeIconType;
    unlocked: boolean;
    currentValue: number;
    targetValue: number;
    progressText: string;
}
