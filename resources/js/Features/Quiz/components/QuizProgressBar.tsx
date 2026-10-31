interface QuizProgressBarProps {
    currentQuestionNumber: number;
    totalQuestions: number;
    percentage: number;
    dimension?: string;
}

export default function QuizProgressBar({
    currentQuestionNumber,
    totalQuestions,
    percentage,
    dimension,
}: QuizProgressBarProps) {
    return (
        <div className="w-full">
            {/* Header info */}
            <div className="flex flex-wrap items-center justify-between gap-1 mb-2.5 font-heading text-sm sm:text-base font-bold">
                <div className="flex items-center gap-2">
                    <span className="text-charcoal tracking-tight">
                        Question {currentQuestionNumber} of {totalQuestions}
                    </span>
                    {dimension && (
                        <span className="hidden sm:inline-block text-xs font-semibold text-muted">
                            • {dimension}
                        </span>
                    )}
                </div>
                <span className="text-muted tracking-tight text-xs sm:text-sm">
                    {percentage}% done
                </span>
            </div>

            {/* Pill progress track */}
            <div
                className="w-full h-3.5 sm:h-4 rounded-full border-2 border-charcoal bg-white p-0.5 shadow-[1.5px_1.5px_0px_#29243A] overflow-hidden"
                role="progressbar"
                aria-valuenow={percentage}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`Quiz progress: ${percentage}%`}
            >
                <div
                    className="h-full rounded-full bg-purple transition-all duration-300 ease-out"
                    style={{ width: `${Math.max(percentage, 3)}%` }}
                />
            </div>
        </div>
    );
}

