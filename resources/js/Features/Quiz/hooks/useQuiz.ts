import { useState, useEffect, useMemo, useCallback } from 'react';
import { QuizAnswers, QuizQuestion, QuizResult } from '../types';
import { calculateQuizResults } from '../utils/scoring';

const LOCAL_STORAGE_KEY = 'pathly_quiz_state_v1';

export interface UseQuizOptions {
    questions: QuizQuestion[];
    onComplete?: (result: QuizResult) => void;
}

export function useQuiz({ questions, onComplete }: UseQuizOptions) {
    const totalQuestions = questions.length;

    // Load initial state from localStorage if available
    const [currentIndex, setCurrentIndex] = useState<number>(0);
    const [answers, setAnswers] = useState<QuizAnswers>({});
    const [isInitialized, setIsInitialized] = useState(false);

    // Load saved progress on mount
    useEffect(() => {
        try {
            const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
            if (saved) {
                const parsed = JSON.parse(saved);
                if (parsed.answers && typeof parsed.answers === 'object') {
                    setAnswers(parsed.answers);
                }
                if (typeof parsed.currentIndex === 'number' && parsed.currentIndex < totalQuestions) {
                    setCurrentIndex(parsed.currentIndex);
                }
            }
        } catch (e) {
            // Ignore parse errors
        } finally {
            setIsInitialized(true);
        }
    }, [totalQuestions]);

    // Save progress to localStorage whenever answers or index change
    useEffect(() => {
        if (!isInitialized) return;
        try {
            localStorage.setItem(
                LOCAL_STORAGE_KEY,
                JSON.stringify({
                    answers,
                    currentIndex,
                    updatedAt: new Date().toISOString(),
                }),
            );
        } catch (e) {
            // Storage quota or disabled
        }
    }, [answers, currentIndex, isInitialized]);

    const currentQuestion = useMemo(
        () => questions[currentIndex] || questions[0],
        [questions, currentIndex],
    );

    const selectedOptionId = answers[currentQuestion.id] || null;
    const isAnswered = Boolean(selectedOptionId);
    const isFirstQuestion = currentIndex === 0;
    const isLastQuestion = currentIndex === totalQuestions - 1;

    // Progress percentage (e.g. Question 1 = 0%, Question 8 = 88%, Complete = 100%)
    const progressPercentage = useMemo(() => {
        const answeredCount = Object.keys(answers).length;
        return Math.min(Math.round((answeredCount / totalQuestions) * 100), 100);
    }, [answers, totalQuestions]);

    const selectOption = useCallback(
        (optionId: string) => {
            setAnswers((prev) => ({
                ...prev,
                [currentQuestion.id]: optionId,
            }));
        },
        [currentQuestion.id],
    );

    const nextQuestion = useCallback(() => {
        if (!isAnswered) return;

        if (isLastQuestion) {
            const result = calculateQuizResults(answers, questions);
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
    }, [isAnswered, isLastQuestion, answers, questions, onComplete, totalQuestions]);

    const prevQuestion = useCallback(() => {
        setCurrentIndex((prev) => Math.max(prev - 1, 0));
    }, []);

    const resetQuiz = useCallback(() => {
        setAnswers({});
        setCurrentIndex(0);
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

