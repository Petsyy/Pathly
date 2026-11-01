import { Link } from '@inertiajs/react';

interface QuizIntroCardProps {
    totalQuestions: number;
    currentIndex: number;
    answeredCount: number;
    hasSavedProgress: boolean;
    onStart: () => void;
    onResume: () => void;
    onReset: () => void;
}

export default function QuizIntroCard({
    totalQuestions,
    currentIndex,
    answeredCount,
    hasSavedProgress,
    onStart,
    onResume,
    onReset,
}: QuizIntroCardProps) {
    return (
        <div className="relative animate-fade-up rounded-[2rem] sm:rounded-[2.5rem] border-2 border-charcoal bg-white p-6 sm:p-10 md:p-14 shadow-[5px_5px_0px_#29243A] sm:shadow-[7px_7px_0px_#29243A]">
            {/* Top Right Decorative Sparkle */}
            <span
                className="absolute -top-3.5 -right-3 text-2xl sm:text-3xl text-purple select-none pointer-events-none"
                aria-hidden="true"
            >
                ✦
            </span>

            {/* Badge */}
            <div className="flex items-center gap-2 mb-3">
                <span className="rounded-full border border-charcoal bg-lavender px-3 py-1 font-heading text-xs font-bold uppercase tracking-wider text-charcoal">
                    ✦ Career Interest Quiz
                </span>
                <span className="font-heading text-xs font-bold text-muted">
                    {totalQuestions} Questions
                </span>
            </div>

            {/* Headline */}
            <h1 className="max-w-2xl font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-charcoal leading-[1.15]">
                Discover where you{' '}
                <span className="relative inline-block text-purple">
                    belong
                    <svg
                        className="absolute -bottom-2 left-0 w-full text-purple/30"
                        height="8"
                        viewBox="0 0 100 8"
                        fill="none"
                        preserveAspectRatio="none"
                    >
                        <path
                            d="M0 5C25 1 50 7 75 3C87.5 1 95 6 100 4"
                            stroke="currentColor"
                            strokeWidth="3"
                            strokeLinecap="round"
                        />
                    </svg>
                </span>{' '}
                in tech.
            </h1>

            {/* Subtitle */}
            <p className="mt-3.5 max-w-xl font-sans text-sm sm:text-base leading-relaxed text-muted">
                Take a few minutes to explore what sparks your curiosity. There are no tricky technical
                tests—just honest questions about how you think, solve problems, and like to work.
            </p>

            {/* 3 Value Highlight Chips */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4">
                {/* Chip 1: Quick */}
                <div className="flex items-start gap-3 rounded-2xl border-2 border-charcoal bg-cream/70 p-3.5 sm:p-4 shadow-[2px_2px_0px_#29243A]">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-charcoal bg-butter text-charcoal">
                        <svg
                            className="h-5 w-5"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                        >
                            <circle cx="12" cy="12" r="10" />
                            <polyline points="12 6 12 12 16 14" />
                        </svg>
                    </div>
                    <div>
                        <h4 className="font-heading text-sm font-bold text-charcoal">~3 Minutes</h4>
                        <p className="font-sans text-xs text-muted">Quick & easy to finish</p>
                    </div>
                </div>

                {/* Chip 2: Zero Coding */}
                <div className="flex items-start gap-3 rounded-2xl border-2 border-charcoal bg-cream/70 p-3.5 sm:p-4 shadow-[2px_2px_0px_#29243A]">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-charcoal bg-mint text-charcoal">
                        <svg
                            className="h-5 w-5"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                        >
                            <path d="M12 2v4" />
                            <path d="M12 18v4" />
                            <path d="M4.93 4.93l2.83 2.83" />
                            <path d="M16.24 16.24l2.83 2.83" />
                            <path d="M2 12h4" />
                            <path d="M18 12h4" />
                            <path d="M4.93 19.07l2.83-2.83" />
                            <path d="M16.24 7.76l2.83-2.83" />
                        </svg>
                    </div>
                    <div>
                        <h4 className="font-heading text-sm font-bold text-charcoal">Zero Experience</h4>
                        <p className="font-sans text-xs text-muted">No coding required</p>
                    </div>
                </div>

                {/* Chip 3: Top 3 Matches */}
                <div className="flex items-start gap-3 rounded-2xl border-2 border-charcoal bg-cream/70 p-3.5 sm:p-4 shadow-[2px_2px_0px_#29243A]">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-charcoal bg-lavender text-charcoal">
                        <svg
                            className="h-5 w-5"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                        >
                            <circle cx="12" cy="12" r="10" />
                            <circle cx="12" cy="12" r="6" />
                            <circle cx="12" cy="12" r="2" />
                        </svg>
                    </div>
                    <div>
                        <h4 className="font-heading text-sm font-bold text-charcoal">Top 3 Matches</h4>
                        <p className="font-sans text-xs text-muted">Rule-based scoring</p>
                    </div>
                </div>
            </div>

            {/* Resume Progress Callout or Start Actions */}
            <div className="mt-8 pt-6 border-t-2 border-dashed border-charcoal/15">
                {hasSavedProgress ? (
                    <div className="rounded-2xl border-2 border-charcoal bg-butter/40 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                            <div className="flex items-center gap-2">
                                <span className="flex h-2.5 w-2.5 rounded-full bg-purple animate-pulse" />
                                <h4 className="font-heading text-sm sm:text-base font-bold text-charcoal">
                                    You have a quiz in progress!
                                </h4>
                            </div>
                            <p className="mt-0.5 font-sans text-xs text-charcoal/80">
                                You previously answered {answeredCount} of {totalQuestions} questions (currently at Question {currentIndex + 1}).
                            </p>
                        </div>

                        <div className="flex items-center gap-2.5 shrink-0">
                            <button
                                type="button"
                                onClick={onReset}
                                className="rounded-full border-2 border-charcoal bg-white px-4 py-2 font-heading text-xs font-bold text-charcoal shadow-[2px_2px_0px_#29243A] hover:bg-cream transition-all cursor-pointer"
                            >
                                Start Fresh ↺
                            </button>

                            <button
                                type="button"
                                onClick={onResume}
                                className="inline-flex items-center gap-1.5 rounded-full border-2 border-charcoal bg-purple px-5 py-2 font-heading text-xs sm:text-sm font-bold text-white shadow-[2px_2px_0px_#29243A] hover:-translate-y-[1px] hover:shadow-[3px_3px_0px_#29243A] transition-all cursor-pointer"
                            >
                                <span>Resume Question {currentIndex + 1}</span>
                                <span>↗</span>
                            </button>
                        </div>
                    </div>
                ) : (
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-2 text-xs font-sans text-muted">
                            <span className="text-purple font-bold">✦</span>
                            <span>Earn +100 XP upon completion towards your student level!</span>
                        </div>

                        <button
                            type="button"
                            onClick={onStart}
                            className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-charcoal bg-purple px-8 py-3.5 font-heading text-base font-bold text-white shadow-[3.5px_3.5px_0px_#29243A] transition-all hover:-translate-x-[1px] hover:-translate-y-[1px] hover:shadow-[4.5px_4.5px_0px_#29243A] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none cursor-pointer"
                        >
                            <span>Start Career Quiz</span>
                            <span className="text-lg">↗</span>
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}

