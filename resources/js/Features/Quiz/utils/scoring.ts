import { CareerId } from '@/Features/Careers/types';
import { QuizAnswers, QuizQuestion, QuizResult, CareerScore } from '../types';

export const ALL_CAREER_IDS: CareerId[] = [
    'software-development',
    'mobile-development',
    'cybersecurity',
    'data-and-ai',
    'cloud-and-networking',
    'ui-ux-design',
    'quality-assurance',
    'it-support',
];

/**
 * Deterministically computes career match scores from user's quiz answers.
 * Returns the ranked list of career scores and the top 3 recommended paths.
 */
export function calculateQuizResults(
    answers: QuizAnswers,
    questions: QuizQuestion[],
): QuizResult {
    // 1. Initialize tally for all 8 careers to 0
    const rawScores: Record<CareerId, number> = {
        'software-development': 0,
        'mobile-development': 0,
        cybersecurity: 0,
        'data-and-ai': 0,
        'cloud-and-networking': 0,
        'ui-ux-design': 0,
        'quality-assurance': 0,
        'it-support': 0,
    };

    // 2. Sum up points for each selected answer
    for (const question of questions) {
        const selectedOptionId = answers[question.id];
        if (!selectedOptionId) continue;

        const option = question.options.find((opt) => opt.id === selectedOptionId);
        if (!option) continue;

        for (const [careerId, points] of Object.entries(option.scores)) {
            if (careerId in rawScores && typeof points === 'number') {
                rawScores[careerId as CareerId] += points;
            }
        }
    }

    // 3. Find maximum possible score for percentage scaling
    const maxScore = Math.max(...Object.values(rawScores), 1);

    // 4. Rank careers deterministically (score descending, then careerId alphabetically for stable ties)
    const sortedCareers: CareerScore[] = (Object.keys(rawScores) as CareerId[])
        .map((careerId) => {
            const score = rawScores[careerId];
            return {
                careerId,
                score,
                percentage: Math.min(Math.round((score / maxScore) * 100), 100),
            };
        })
        .sort((a, b) => {
            if (b.score !== a.score) {
                return b.score - a.score;
            }
            return a.careerId.localeCompare(b.careerId);
        });

    const topCareers = sortedCareers.slice(0, 3).map((item) => item.careerId);

    return {
        topCareers,
        scores: sortedCareers,
        completedAt: new Date().toISOString(),
    };
}

