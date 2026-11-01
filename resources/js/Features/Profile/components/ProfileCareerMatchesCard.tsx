import { useState, useEffect } from 'react';
import { Link } from '@inertiajs/react';
import { CAREER_PATHS } from '@/Features/Careers/data/careers';

export type TopCareerEntry = string | {
    id?: string;
    careerId?: string;
    title?: string;
    match_percentage?: number;
    matchPercentage?: number;
    description?: string;
    score?: number;
};

export interface LatestQuizResult {
    id: number;
    top_careers: TopCareerEntry[];
    scores: any;
    created_at: string;
}

interface ProfileCareerMatchesCardProps {
    latestQuizResult: LatestQuizResult | null;
}

function resolveCareerDetails(entry: TopCareerEntry, scores: any) {
    const careerId = typeof entry === 'string' ? entry : (entry?.id || entry?.careerId || '');
    const matched = CAREER_PATHS.find((c) => c.id === careerId);

    let matchPercentage = 0;
    if (typeof entry === 'object' && typeof entry.match_percentage === 'number') {
        matchPercentage = entry.match_percentage;
    } else if (typeof entry === 'object' && typeof entry.matchPercentage === 'number') {
        matchPercentage = entry.matchPercentage;
    } else if (Array.isArray(scores)) {
        const found = scores.find((s: any) => (s.careerId || s.id) === careerId);
        matchPercentage = found?.percentage ?? 0;
    } else if (scores && typeof scores === 'object') {
        const val = scores[careerId];
        matchPercentage = typeof val === 'number' ? val : (val?.percentage ?? 0);
    }

    return {
        careerId,
        title: (typeof entry === 'object' && entry?.title) ? entry.title : (matched?.title || 'Tech Specialization'),
        persona: matched?.persona || 'Tech Track',
        slug: matched?.slug || careerId,
        matchPercentage,
        matched,
    };
}

export default function ProfileCareerMatchesCard({
    latestQuizResult,
}: ProfileCareerMatchesCardProps) {
    const [localQuizResult, setLocalQuizResult] = useState<LatestQuizResult | null>(null);

    // LocalStorage fallback for guests who took the quiz
    useEffect(() => {
        if (!latestQuizResult) {
            try {
                const saved = localStorage.getItem('pathly_quiz_results');
                if (saved) {
                    const parsed = JSON.parse(saved);
                    setLocalQuizResult({
                        id: 0,
                        top_careers: parsed.topCareers || [],
                        scores: parsed.scores || [],
                        created_at: parsed.completedAt
                            ? new Date(parsed.completedAt).toLocaleDateString()
                            : 'Recently',
                    });
                }
            } catch (e) {
                // Ignore
            }
        }
    }, [latestQuizResult]);

    const activeQuiz = latestQuizResult || localQuizResult;

    return (
        <div className="rounded-3xl border-2 border-charcoal bg-white p-6 sm:p-8 shadow-[4px_4px_0px_#29243A] space-y-4">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="font-heading text-xl font-bold text-charcoal">
                        Your Career Matches
                    </h2>
                    <p className="font-sans text-xs text-muted">
                        {activeQuiz
                            ? `Based on your quiz completed on ${activeQuiz.created_at}`
                            : 'Take the quick interest quiz to discover your top paths.'}
                    </p>
                </div>

                {activeQuiz && (
                    <Link
                        href={route('quiz.results')}
                        className="font-heading text-xs font-bold text-purple underline underline-offset-4 hover:text-charcoal"
                    >
                        Full Report →
                    </Link>
                )}
            </div>

            {activeQuiz && activeQuiz.top_careers?.length > 0 ? (
                <div className="space-y-3 pt-2">
                    {activeQuiz.top_careers.slice(0, 3).map((entry, idx) => {
                        const info = resolveCareerDetails(entry, activeQuiz.scores);
                        const rankBadge = ['bg-butter', 'bg-lavender', 'bg-mint'][idx] || 'bg-cream';

                        return (
                            <div
                                key={info.careerId || idx}
                                className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-2xl border-2 border-charcoal bg-cream/50 p-4 transition-all hover:bg-cream"
                            >
                                <div className="flex items-center gap-3">
                                    <span
                                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-charcoal ${rankBadge} font-heading text-xs font-bold text-charcoal shadow-[1px_1px_0px_#29243A]`}
                                    >
                                        #{idx + 1}
                                    </span>
                                    <div>
                                        <h3 className="font-heading text-sm font-bold text-charcoal">
                                            {info.title}
                                        </h3>
                                        <span className="font-sans text-xs text-muted">
                                            {info.persona}
                                        </span>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between sm:justify-end gap-2.5 pt-2 sm:pt-0 border-t border-charcoal/10 sm:border-none">
                                    {info.matchPercentage > 0 && (
                                        <span className="rounded-full border border-charcoal bg-mint px-2.5 py-0.5 font-heading text-xs font-bold text-charcoal shadow-[1px_1px_0px_#29243A]">
                                            {info.matchPercentage}% Match
                                        </span>
                                    )}
                                    <Link
                                        href={route('careers.show', { slug: info.slug })}
                                        className="rounded-full border border-charcoal bg-white px-3 py-1 font-heading text-xs font-bold text-charcoal shadow-[1px_1px_0px_#29243A] hover:bg-lavender transition-all"
                                    >
                                        View Guide →
                                    </Link>
                                </div>
                            </div>
                        );
                    })}

                    <div className="pt-2 text-center">
                        <Link
                            href={route('quiz')}
                            className="font-sans text-xs text-muted hover:text-purple underline underline-offset-2"
                        >
                            Retake career quiz
                        </Link>
                    </div>
                </div>
            ) : (
                <div className="rounded-2xl border-2 border-dashed border-charcoal/20 bg-cream/40 p-6 text-center space-y-3">
                    <p className="font-sans text-sm text-muted">
                        You haven't taken the career quiz yet.
                    </p>
                    <Link
                        href={route('quiz')}
                        className="inline-flex items-center gap-1.5 rounded-full border-2 border-charcoal bg-purple px-5 py-2 font-heading text-xs font-bold text-white shadow-[2px_2px_0px_#29243A] hover:-translate-y-0.5 hover:shadow-[3px_3px_0px_#29243A] transition-all"
                    >
                        <span>Discover Your IT Path</span>
                        <span>→</span>
                    </Link>
                </div>
            )}
        </div>
    );
}

