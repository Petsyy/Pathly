import { useEffect } from 'react';
import { QuizResult } from '../types';
import { getCareerById } from '@/Features/Careers/data/careers';
import QuizResultCard from './QuizResultCard';
import { Link, usePage } from '@inertiajs/react';
import { PageProps } from '@/types';
import { useAudio } from '@/Features/Audio/context/AudioContext';

interface QuizResultsViewProps {
    result: QuizResult;
    onRetake: () => void;
}

export default function QuizResultsView({ result, onRetake }: QuizResultsViewProps) {
    const { auth } = usePage<PageProps>().props;
    const { playSuccess } = useAudio();

    // Play celebratory success chime when results reveal
    useEffect(() => {
        playSuccess();
    }, [playSuccess]);
    // Map top 3 careers with their respective scores
    const topCareerItems = result.topCareers.slice(0, 3).map((careerId, index) => {
        const career = getCareerById(careerId);
        const score = result.scores.find((s) => s.careerId === careerId) || {
            careerId,
            score: 0,
            percentage: Math.max(90 - index * 15, 60),
        };
        return { career, score, index };
    });

    return (
        <div className="w-full">
            {/* Header / Headline */}
            <div className="pt-2 sm:pt-4 pb-8 sm:pb-12 animate-fade-up">
                <h1 className="font-heading text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-tight text-charcoal leading-[1.15]">
                    Look what we{' '}
                    <span className="relative inline-block text-purple">
                        discovered!
                        {/* Purple Squiggle Underline */}
                        <svg
                            className="absolute -bottom-2.5 left-0 w-full text-purple sm:-bottom-3"
                            height="14"
                            viewBox="0 0 160 12"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true"
                        >
                            <path
                                d="M2 7C24 3 50 3 75 7C100 11 130 11 158 6"
                                stroke="currentColor"
                                strokeWidth="4"
                                strokeLinecap="round"
                            />
                        </svg>
                    </span>{' '}
                    <span className="inline-flex items-center gap-1 select-none align-middle ml-1.5">
                        <span className="text-butter text-3xl sm:text-4xl lg:text-5xl animate-sparkle">✦</span>
                        <span className="text-peach text-xl sm:text-2xl lg:text-3xl -mt-3 sm:-mt-4 animate-sparkle delay-200">✦</span>
                    </span>
                </h1>

                <p className="mt-4 max-w-xl font-sans text-base sm:text-lg text-muted leading-relaxed">
                    Your answers give us a starting point for exploring careers that may suit you.
                </p>
            </div>

            {/* 3 Stacked Wide Career Cards */}
            <div className="space-y-6 sm:space-y-8">
                {topCareerItems.map(({ career, score, index }) => {
                    if (!career) return null;
                    const delayClass = index === 0 ? '' : index === 1 ? 'delay-100' : 'delay-200';
                    return (
                        <div key={career.id} className={`animate-fade-up ${delayClass}`}>
                            <QuizResultCard
                                career={career}
                                score={score}
                                rankIndex={index}
                            />
                        </div>
                    );
                })}
            </div>

            {/* Compare Top 2 Matches Callout */}
            {result.topCareers.length >= 2 && (
                <div className="mt-8 rounded-3xl border-2 border-charcoal bg-butter/40 p-5 sm:p-6 shadow-[3px_3px_0px_#29243A] flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-fade-up delay-250">
                    <div className="flex items-center gap-3.5">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border-2 border-charcoal bg-white shadow-[2px_2px_0px_#29243A]">
                            <svg
                                className="h-5 w-5 text-charcoal"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                            >
                                <path d="M12 3v17" />
                                <path d="M5 21h14" />
                                <path d="M6 7l6-3 6 3" />
                                <path d="M6 7l-3 7h6l-3-7z" />
                                <path d="M18 7l-3 7h6l-3-7z" />
                            </svg>
                        </div>
                        <div>
                            <p className="font-heading text-sm sm:text-base font-bold text-charcoal">
                                Torn between your top results?
                            </p>
                            <p className="font-sans text-xs sm:text-sm text-charcoal/80">
                                Compare your #1 and #2 matches side-by-side to see the day-to-day difference.
                            </p>
                        </div>
                    </div>
                    <Link
                        href={`/compare?c1=${result.topCareers[0]}&c2=${result.topCareers[1]}`}
                        className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full border-2 border-charcoal bg-purple px-5 py-2.5 font-heading text-xs sm:text-sm font-bold text-white shadow-[2px_2px_0px_#29243A] transition-all hover:-translate-y-[1px] hover:shadow-[3px_3px_0px_#29243A] cursor-pointer"
                    >
                        <span>Compare Top 2 Matches</span>
                        <span>↗</span>
                    </Link>
                </div>
            )}

            {/* Guest Save Progress Callout */}
            {!auth?.user && (
                <div className="mt-6 rounded-3xl border-2 border-charcoal bg-mint/40 p-5 sm:p-6 shadow-[3px_3px_0px_#29243A] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border-2 border-charcoal bg-white shadow-[2px_2px_0px_#29243A]">
                            <span className="font-heading font-bold text-lg text-purple select-none">✦</span>
                        </div>
                        <div>
                            <p className="font-heading text-sm sm:text-base font-bold text-charcoal">
                                Keep your matches & XP across your devices
                            </p>
                            <p className="font-sans text-xs sm:text-sm text-charcoal/80">
                                Create a free account to permanently save your quiz history and track learning roadmap milestones.
                            </p>
                        </div>
                    </div>
                    <Link
                        href={route('register')}
                        className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full border-2 border-charcoal bg-white px-5 py-2.5 font-heading text-xs sm:text-sm font-bold text-charcoal shadow-[2px_2px_0px_#29243A] transition-all hover:-translate-y-[1px] hover:shadow-[3px_3px_0px_#29243A] cursor-pointer"
                    >
                        <span>Save My Progress</span>
                        <span className="text-purple">↗</span>
                    </Link>
                </div>
            )}

            {/* Navigation & Action Controls below cards */}
            <div className="mt-10 sm:mt-12">
                <div className="flex flex-wrap items-center gap-5">
                    {/* Retake Quiz Button */}
                    <button
                        type="button"
                        onClick={onRetake}
                        className="inline-flex items-center gap-2 rounded-full border-2 border-charcoal bg-white px-5 py-2.5 font-heading text-sm font-bold text-charcoal shadow-[2px_2px_0px_#29243A] transition-all hover:-translate-x-[1px] hover:-translate-y-[1px] hover:shadow-[3px_3px_0px_#29243A] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none cursor-pointer"
                    >
                        <span className="text-base leading-none">↺</span>
                        <span>Retake Quiz</span>
                    </button>

                    {/* Explore All Careers Link */}
                    <Link
                        href={route('careers')}
                        className="font-heading text-sm font-bold text-charcoal underline underline-offset-4 hover:text-purple transition-colors"
                    >
                        Explore All Careers
                    </Link>
                </div>

                {/* Disclaimer Note */}
                <p className="mt-6 text-xs sm:text-sm text-muted font-sans leading-relaxed">
                    These are suggestions, not a verdict. Your interests will grow — come back anytime.
                </p>
            </div>

            {/* Dashed Separator Line */}
            <div className="border-t-2 border-dashed border-charcoal/20 my-12 sm:my-16" />

            {/* Minimal Footer from attached design */}
            <footer className="pb-8">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 font-sans text-sm">
                    {/* Brand */}
                    <div>
                        <Link
                            href={route('welcome')}
                            className="inline-flex items-center gap-1 font-heading text-xl font-bold tracking-tight text-charcoal transition-opacity hover:opacity-90"
                        >
                            <span className="text-purple text-base leading-none">✦</span>
                            <span className="leading-none">pathly</span>
                            <span className="text-purple leading-none">.</span>
                        </Link>
                        <p className="text-xs text-muted font-sans mt-0.5">
                            Discover your path in tech.
                        </p>
                    </div>

                    {/* Navigation Links */}
                    <div className="flex flex-wrap items-center gap-6 font-semibold text-muted text-xs sm:text-sm">
                        <Link href={route('welcome')} className="hover:text-charcoal transition-colors">
                            Home
                        </Link>
                        <Link href={route('careers')} className="hover:text-charcoal transition-colors">
                            Explore Careers
                        </Link>
                        <Link href={route('compare')} className="hover:text-charcoal transition-colors">
                            Compare
                        </Link>
                        <Link href={route('how-it-works')} className="hover:text-charcoal transition-colors">
                            How It Works
                        </Link>
                        <Link href={route('quiz')} className="hover:text-charcoal transition-colors font-bold text-charcoal">
                            Career Quiz
                        </Link>
                    </div>

                    {/* Copyright */}
                    <p className="text-xs text-muted font-medium">
                        © {new Date().getFullYear()} Pathly
                    </p>
                </div>
            </footer>
        </div>
    );
}
