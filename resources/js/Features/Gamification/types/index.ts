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
