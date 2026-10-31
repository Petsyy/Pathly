import { QuizQuestion } from '../types';
import QuizOptionCard from './QuizOptionCard';

interface QuizQuestionCardProps {
    question: QuizQuestion;
    selectedOptionId: string | null;
    isFirstQuestion: boolean;
    isLastQuestion: boolean;
    isSubmitting?: boolean;
    onSelectOption: (optionId: string) => void;
    onNext: () => void;
    onBack: () => void;
}

export default function QuizQuestionCard({
    question,
    selectedOptionId,
    isFirstQuestion,
    isLastQuestion,
    isSubmitting = false,
    onSelectOption,
    onNext,
    onBack,
}: QuizQuestionCardProps) {
    const canProceed = Boolean(selectedOptionId);

    return (
        <div className="relative animate-fade-up rounded-[2rem] sm:rounded-[2.5rem] border-2 border-charcoal bg-white p-6 sm:p-10 md:p-12 shadow-[5px_5px_0px_#29243A] sm:shadow-[7px_7px_0px_#29243A]">
            {/* Top Right Decorative Sparkle */}
            <span
                className="absolute -top-3.5 -right-3 text-2xl sm:text-3xl text-purple select-none pointer-events-none animate-sparkle"
                aria-hidden="true"
            >
                ✦
            </span>

            {/* Thematic Dimension Pill Badge */}
            <div className="flex items-center gap-2 mb-4">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-charcoal bg-lavender px-3 py-1 font-heading text-xs font-bold uppercase tracking-wider text-charcoal shadow-[1px_1px_0px_#29243A]">
                    <span className="text-purple">✦</span>
                    <span>{question.dimension}</span>
                </span>
                <span className="font-heading text-xs font-semibold text-muted">
                    Dimension {Math.ceil(question.number / 3)} of 4
                </span>
            </div>

            {/* Question Text */}
            <h2 className="max-w-2xl font-heading text-2xl font-bold tracking-tight text-charcoal sm:text-3xl md:text-4xl md:leading-[1.2]">
                {question.question}
            </h2>

            {/* Beginner-friendly Guidance Context */}
            {question.description && (
                <p className="mt-2.5 max-w-2xl font-sans text-sm sm:text-base text-muted leading-relaxed">
                    {question.description}
                </p>
            )}

            {/* 2x2 Options Grid */}
            <div
                className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4"
                role="radiogroup"
                aria-label={question.question}
            >
                {question.options.map((option) => (
                    <QuizOptionCard
                        key={option.id}
                        option={option}
                        isSelected={selectedOptionId === option.id}
                        onSelect={() => onSelectOption(option.id)}
                    />
                ))}
            </div>

            {/* Card Footer Actions */}
            <div className="mt-8 sm:mt-10 flex items-center justify-between pt-2">
                {/* Back Button */}
                {isFirstQuestion ? (
                    <button
                        type="button"
                        disabled
                        className="inline-flex items-center gap-1.5 rounded-full border-2 border-charcoal/20 px-5 sm:px-6 py-2.5 font-sans text-sm font-bold text-muted/40 cursor-not-allowed select-none"
                    >
                        <span>← Back</span>
                    </button>
                ) : (
                    <button
                        type="button"
                        onClick={onBack}
                        className="inline-flex items-center gap-1.5 rounded-full border-2 border-charcoal bg-white px-5 sm:px-6 py-2.5 font-sans text-sm font-bold text-charcoal shadow-[2px_2px_0px_#29243A] transition-all hover:-translate-x-[1px] hover:-translate-y-[1px] hover:shadow-[3px_3px_0px_#29243A] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none select-none cursor-pointer"
                    >
                        <span>← Back</span>
                    </button>
                )}

                {/* Next / Submit Button */}
                <button
                    type="button"
                    disabled={!canProceed || isSubmitting}
                    onClick={onNext}
                    className={`inline-flex items-center justify-center gap-2 rounded-full border-2 font-sans text-sm sm:text-base font-bold transition-all px-7 sm:px-8 py-3 select-none ${
                        canProceed && !isSubmitting
                            ? 'border-charcoal bg-purple text-white shadow-[3.5px_3.5px_0px_#29243A] hover:-translate-x-[1px] hover:-translate-y-[1px] hover:shadow-[4.5px_4.5px_0px_#29243A] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none cursor-pointer'
                            : 'border-charcoal/30 bg-purple/40 text-white/80 cursor-not-allowed shadow-none'
                    }`}
                >
                    <span>
                        {isSubmitting
                            ? 'Finding your matches...'
                            : isLastQuestion
                              ? 'See Results'
                              : 'Next'}
                    </span>
                    <span className="text-base sm:text-lg">
                        {isSubmitting ? '✦' : '→'}
                    </span>
                </button>
            </div>
        </div>
    );
}

