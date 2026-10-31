import { CareerId } from '@/Features/Careers/types';

export type QuizDimension =
    | 'Problem Solving'
    | 'Tangible Creation'
    | 'Work Style'
    | 'Real-World Impact';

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
    dimension: QuizDimension;
    question: string;
    description: string;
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

