import { useState, useEffect, useMemo, useCallback } from 'react';
import { QuizAnswers, QuizQuestion, QuizResult } from '../types';
import { calculateQuizResults } from '../utils/scoring';
import { generateDynamicQuiz } from '../utils/questionSelector';
import { QUIZ_QUESTION_BANK } from '../data/questions';

const LOCAL_STORAGE_KEY = 'pathly_quiz_state_v1';

export interface UseQuizOptions {
    questions?: QuizQuestion[];
    onComplete?: (result: QuizResult) => void;
}

export function useQuiz({ questions: initialQuestions, onComplete }: UseQuizOptions = {}) {
    // 1. Maintain active quiz questions (defaults to fresh balanced questions drawn from question bank)
    const [activeQuestions, setActiveQuestions] = useState<QuizQuestion[]>(() => {
        if (initialQuestions && initialQuestions.length > 0) {
            return initialQuestions;
        }
        return generateDynamicQuiz(QUIZ_QUESTION_BANK);
    });

    const totalQuestions = activeQuestions.length;

    // 2. Track current index and answers
    const [currentIndex, setCurrentIndex] = useState<number>(0);
    const [answers, setAnswers] = useState<QuizAnswers>({});
    const [isInitialized, setIsInitialized] = useState(false);

    // 3. Load saved progress and active questions on mount
    useEffect(() => {
        try {
            const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
            if (saved) {
                const parsed = JSON.parse(saved);

                // Restore active questions if preserved in session
                if (
                    Array.isArray(parsed.activeQuestions) &&
                    parsed.activeQuestions.length > 0 &&
                    !initialQuestions
                ) {
                    setActiveQuestions(parsed.activeQuestions);
                }

                if (parsed.answers && typeof parsed.answers === 'object') {
                    setAnswers(parsed.answers);
                }

                const maxLen = parsed.activeQuestions?.length || totalQuestions;
                if (typeof parsed.currentIndex === 'number' && parsed.currentIndex < maxLen) {
                    setCurrentIndex(parsed.currentIndex);
                }
            }
        } catch (e) {
            // Ignore parse errors
        } finally {
            setIsInitialized(true);
        }
    }, [initialQuestions, totalQuestions]);

    // 4. Save progress to localStorage whenever answers, currentIndex, or activeQuestions change
    useEffect(() => {
        if (!isInitialized) return;
        try {
            localStorage.setItem(
                LOCAL_STORAGE_KEY,
                JSON.stringify({
                    activeQuestions,
                    answers,
                    currentIndex,
                    updatedAt: new Date().toISOString(),
                }),
            );
        } catch (e) {
            // Storage quota or disabled
        }
    }, [activeQuestions, answers, currentIndex, isInitialized]);

    const currentQuestion = useMemo(
        () => activeQuestions[currentIndex] || activeQuestions[0],
        [activeQuestions, currentIndex],
    );

    const selectedOptionId = answers[currentQuestion?.id] || null;
    const isAnswered = Boolean(selectedOptionId);
    const isFirstQuestion = currentIndex === 0;
    const isLastQuestion = currentIndex === totalQuestions - 1;

    // Progress percentage
    const progressPercentage = useMemo(() => {
        const answeredCount = Object.keys(answers).length;
        return Math.min(Math.round((answeredCount / totalQuestions) * 100), 100);
    }, [answers, totalQuestions]);

    const selectOption = useCallback(
        (optionId: string) => {
            if (!currentQuestion) return;
            setAnswers((prev) => ({
                ...prev,
                [currentQuestion.id]: optionId,
            }));
        },
        [currentQuestion],
    );

    const nextQuestion = useCallback(() => {
        if (!isAnswered) return;

        if (isLastQuestion) {
            const result = calculateQuizResults(answers, activeQuestions);
            // Save results to localStorage
            try {
                localStorage.setItem('pathly_quiz_results', JSON.stringify(result));
            } catch (e) {
                // Ignore
            }
            onComplete?.(result);
        } else {
            setCurrentIndex((prev) => Math.min(prev + 1, totalQuestions - 1));
        }
    }, [isAnswered, isLastQuestion, answers, activeQuestions, onComplete, totalQuestions]);

    const prevQuestion = useCallback(() => {
        setCurrentIndex((prev) => Math.max(prev - 1, 0));
    }, []);

    const resetQuiz = useCallback(() => {
        setAnswers({});
        setCurrentIndex(0);
        // Generate a brand-new unique set of 12 questions with shuffled options
        const freshQuiz = generateDynamicQuiz(QUIZ_QUESTION_BANK);
        setActiveQuestions(freshQuiz);
        try {
            localStorage.removeItem(LOCAL_STORAGE_KEY);
            localStorage.removeItem('pathly_quiz_results');
        } catch (e) {
            // Ignore
        }
    }, []);

    return {
        currentIndex,
        currentQuestion,
        totalQuestions,
        answers,
        selectedOptionId,
        isAnswered,
        isFirstQuestion,
        isLastQuestion,
        progressPercentage,
        selectOption,
        nextQuestion,
        prevQuestion,
        resetQuiz,
        isInitialized,
    };
}
