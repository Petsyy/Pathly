import { useState } from 'react';
import { Head, router } from '@inertiajs/react';
import { QUIZ_QUESTIONS } from '@/Features/Quiz/data/questions';
import { useQuiz } from '@/Features/Quiz/hooks/useQuiz';
import { QuizResult } from '@/Features/Quiz/types';
import QuizTopBar from '@/Features/Quiz/components/QuizTopBar';
import QuizProgressBar from '@/Features/Quiz/components/QuizProgressBar';
import QuizQuestionCard from '@/Features/Quiz/components/QuizQuestionCard';
import QuizExitModal from '@/Features/Quiz/components/QuizExitModal';
import QuizResultsView from '@/Features/Quiz/components/QuizResultsView';

export default function Quiz() {
    const [isExitModalOpen, setIsExitModalOpen] = useState(false);
    const [quizResult, setQuizResult] = useState<QuizResult | null>(null);

    const {
        currentQuestion,
        totalQuestions,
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
        onComplete: (result) => {
            setQuizResult(result);
            router.visit(route('quiz.results'));
        },
    });

    function handleExit() {
        router.visit(route('welcome'));
    }

    function handleRetake() {
        resetQuiz();
        setQuizResult(null);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    return (
        <div
            className="min-h-screen bg-cream font-sans text-charcoal antialiased selection:bg-lavender selection:text-charcoal"
            style={{
                backgroundImage:
                    'radial-gradient(rgba(139, 92, 246, 0.18) 1.5px, transparent 1.5px)',
                backgroundSize: '24px 24px',
            }}
        >
            <Head title="Career Quiz" />

            <div className="mx-auto max-w-4xl px-4 pb-16 sm:px-6 sm:pb-24 lg:px-8">
                {/* Minimal Quiz Header */}
                <QuizTopBar onExitClick={() => setIsExitModalOpen(true)} />

                {quizResult ? (
                    <div className="mt-6 sm:mt-10">
                        <QuizResultsView result={quizResult} onRetake={handleRetake} />
                    </div>
                ) : (
                    <div className="mt-4 sm:mt-8 space-y-6 sm:space-y-8">
                        {/* Progress Bar Area */}
                        <QuizProgressBar
                            currentQuestionNumber={currentQuestion.number}
                            totalQuestions={totalQuestions}
                            percentage={progressPercentage}
                        />

                        {/* Interactive Question Card */}
                        <QuizQuestionCard
                            question={currentQuestion}
                            selectedOptionId={selectedOptionId}
                            isFirstQuestion={isFirstQuestion}
                            isLastQuestion={isLastQuestion}
                            onSelectOption={selectOption}
                            onNext={nextQuestion}
                            onBack={prevQuestion}
                        />
                    </div>
                )}
            </div>

            {/* Exit Confirmation Modal */}
            <QuizExitModal
                isOpen={isExitModalOpen}
                onClose={() => setIsExitModalOpen(false)}
                onConfirmExit={handleExit}
            />
        </div>
    );
}

