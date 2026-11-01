import { QuizDimension, QuizOption, QuizQuestion } from '../types';
import { QUIZ_QUESTION_BANK } from '../data/questions';

/**
 * Fisher-Yates shuffle that returns a new randomized copy of the array.
 */
export function shuffleArray<T>(array: T[]): T[] {
    const copy = [...array];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

const DIMENSIONS: QuizDimension[] = [
    'Problem Solving',
    'Tangible Creation',
    'Work Style',
    'Real-World Impact',
];

const OPTION_LETTERS: ('A' | 'B' | 'C' | 'D')[] = ['A', 'B', 'C', 'D'];
const OPTION_BADGE_COLORS: ('lavender' | 'mint' | 'butter' | 'peach')[] = [
    'lavender',
    'mint',
    'butter',
    'peach',
];

/**
 * Generates a fresh, balanced 12-question quiz from the question bank.
 * - Draws exactly 3 randomized questions from each of the 4 dimensions (3 x 4 = 12 total).
 * - Shuffles the 4 options inside each question so option positions and letters are always unpredictable.
 * - Renumbers the selected questions sequentially 1 to 12.
 */
export function generateDynamicQuiz(
    bank: QuizQuestion[] = QUIZ_QUESTION_BANK,
    questionsPerDimension: number = 3
): QuizQuestion[] {
    const selectedQuestions: QuizQuestion[] = [];

    // 1. Pick balanced questions per dimension
    DIMENSIONS.forEach((dimension) => {
        const matchingQuestions = bank.filter((q) => q.dimension === dimension);
        const shuffled = shuffleArray(matchingQuestions);
        const picked = shuffled.slice(0, questionsPerDimension);
        selectedQuestions.push(...picked);
    });

    // 2. Renumber and shuffle options for every chosen question
    return selectedQuestions.map((question, index) => {
        const shuffledOptions: QuizOption[] = shuffleArray(question.options).map(
            (option, optIdx) => ({
                ...option,
                letter: OPTION_LETTERS[optIdx] || 'A',
                badgeColor: OPTION_BADGE_COLORS[optIdx] || 'lavender',
            })
        );

        return {
            ...question,
            number: index + 1,
            options: shuffledOptions,
        };
    });
}

