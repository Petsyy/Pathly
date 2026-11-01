import { useState } from 'react';
import { Head, router } from '@inertiajs/react';
import { QUIZ_QUESTIONS } from '@/Features/Quiz/data/questions';
import { useQuiz } from '@/Features/Quiz/hooks/useQuiz';
import { useGamification } from '@/Features/Gamification/context/GamificationContext';
import QuizTopBar from '@/Features/Quiz/components/QuizTopBar';
import QuizProgressBar from '@/Features/Quiz/components/QuizProgressBar';
import QuizQuestionCard from '@/Features/Quiz/components/QuizQuestionCard';
import QuizExitModal from '@/Features/Quiz/components/QuizExitModal';
import QuizIntroCard from '@/Features/Quiz/components/QuizIntroCard';

export default function Quiz() {
    const [isStarted, setIsStarted] = useState(false);
    const [isExitModalOpen, setIsExitModalOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { awardQuizCompletion } = useGamification();

    const {
        currentIndex,
        currentQuestion,
        totalQuestions,
        answers,
        selectedOptionId,
        isFirstQuestion,
        isLastQuestion,
        progressPercentage,
        selectOption,
        nextQuestion,
        prevQuestion,
        resetQuiz,
    } = useQuiz({
        questions: QUIZ_QUESTIONS,
        onComplete: () => {
            setIsSubmitting(true);
            awardQuizCompletion();
            router.visit(route('quiz.results'));
        },
    });

    const answeredCount = Object.keys(answers).length;
    const hasSavedProgress = answeredCount > 0 || currentIndex > 0;

    function handleExitClick() {
        if (!isStarted) {
            router.visit(route('welcome'));
        } else {
            setIsExitModalOpen(true);
        }
    }

    function handleConfirmExit() {
        router.visit(route('welcome'));
    }

    function handleReset() {
        resetQuiz();
        setIsStarted(false);
    }

    return (
        <div
            className="min-h-screen bg-cream font-sans text-charcoal antialiased selection:bg-lavender selection:text-charcoal animate-page-entrance"
            style={{
                backgroundImage:
                    'radial-gradient(rgba(139, 92, 246, 0.18) 1.5px, transparent 1.5px)',
                backgroundSize: '24px 24px',
            }}
        >
            <Head title="Career Quiz" />

            <div className="mx-auto max-w-4xl px-4 pb-16 sm:px-6 sm:pb-24 lg:px-8">
                {/* Minimal Quiz Header */}
                <QuizTopBar onExitClick={handleExitClick} />

                <div className="mt-4 sm:mt-8">
                    {!isStarted ? (
                        <QuizIntroCard
                            totalQuestions={totalQuestions}
                            currentIndex={currentIndex}
                            answeredCount={answeredCount}
                            hasSavedProgress={hasSavedProgress}
                            onStart={() => setIsStarted(true)}
                            onResume={() => setIsStarted(true)}
                            onReset={handleReset}
                        />
                    ) : (
                        <div className="space-y-6 sm:space-y-8">
                            {/* Progress Bar Area */}
                            <QuizProgressBar
                                currentQuestionNumber={currentQuestion.number}
                                totalQuestions={totalQuestions}
                                percentage={progressPercentage}
                                dimension={currentQuestion.dimension}
                            />

                            {/* Interactive Question Card */}
                            <QuizQuestionCard
                                question={currentQuestion}
                                selectedOptionId={selectedOptionId}
                                isFirstQuestion={isFirstQuestion}
                                isLastQuestion={isLastQuestion}
                                isSubmitting={isSubmitting}
                                onSelectOption={selectOption}
                                onNext={nextQuestion}
                                onBack={prevQuestion}
                            />
                        </div>
                    )}
                </div>
            </div>

            {/* Exit Confirmation Modal */}
            <QuizExitModal
                isOpen={isExitModalOpen}
                onClose={() => setIsExitModalOpen(false)}
                onConfirmExit={handleConfirmExit}
            />
        </div>
    );
}

