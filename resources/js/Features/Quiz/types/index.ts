import { CareerId } from '@/Features/Careers/types';

export interface QuizOption {
    id: string;
    letter: 'A' | 'B' | 'C' | 'D';
    text: string;
    badgeColor: 'lavender' | 'mint' | 'butter' | 'peach';
    scores: Partial<Record<CareerId, number>>;
}

export interface QuizQuestion {
    id: string;
    number: number;
    question: string;
    description?: string;
    options: QuizOption[];
}

export type QuizAnswers = Record<string, string>; // questionId -> optionId

export interface CareerScore {
    careerId: CareerId;
    score: number;
    percentage: number;
}

export interface QuizResult {
    topCareers: CareerId[];
    scores: CareerScore[];
    completedAt: string;
}

