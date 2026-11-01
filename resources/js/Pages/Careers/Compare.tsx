import { useState, useEffect } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import { CareerId } from '@/Features/Careers/types';
import { CAREER_COMPARISON_PROFILES } from '@/Features/Compare/data/comparisonData';
import CompareSelector from '@/Features/Compare/components/CompareSelector';
import CompareHeroCard from '@/Features/Compare/components/CompareHeroCard';
import CompareMatrix from '@/Features/Compare/components/CompareMatrix';

interface CompareCareersProps {
    initialCareer1?: string;
    initialCareer2?: string;
}

export default function CompareCareers({
    initialCareer1,
    initialCareer2,
}: CompareCareersProps) {
    const validIds = Object.keys(CAREER_COMPARISON_PROFILES) as CareerId[];

    // Parse initial IDs from props or search parameters
    const getInitialId = (candidate: string | undefined, fallback: CareerId): CareerId => {
        if (candidate && validIds.includes(candidate as CareerId)) {
            return candidate as CareerId;
        }
        return fallback;
    };

    const [careerId1, setCareerId1] = useState<CareerId>(() => {
        if (typeof window !== 'undefined') {
            const params = new URLSearchParams(window.location.search);
            const paramC1 = params.get('c1');
            if (paramC1 && validIds.includes(paramC1 as CareerId)) {
                return paramC1 as CareerId;
            }
        }
        return getInitialId(initialCareer1, 'software-development');
    });

    const [careerId2, setCareerId2] = useState<CareerId>(() => {
        if (typeof window !== 'undefined') {
            const params = new URLSearchParams(window.location.search);
            const paramC2 = params.get('c2');
            if (paramC2 && validIds.includes(paramC2 as CareerId)) {
                return paramC2 as CareerId;
            }
        }
        return getInitialId(initialCareer2, 'ui-ux-design');
    });

    // Update query params without full page reload so comparison links can be shared
    const updateUrl = (c1: CareerId, c2: CareerId) => {
        if (typeof window !== 'undefined') {
            const url = new URL(window.location.href);
            url.searchParams.set('c1', c1);
            url.searchParams.set('c2', c2);
            window.history.replaceState({}, '', url.toString());
        }
    };

    const handleSelectCareer1 = (newId: CareerId) => {
        if (newId === careerId2) {
            // Swap if user picked same
            setCareerId2(careerId1);
            setCareerId1(newId);
            updateUrl(newId, careerId1);
        } else {
            setCareerId1(newId);
            updateUrl(newId, careerId2);
        }
    };

    const handleSelectCareer2 = (newId: CareerId) => {
        if (newId === careerId1) {
            // Swap if user picked same
            setCareerId1(careerId2);
            setCareerId2(newId);
            updateUrl(careerId2, newId);
        } else {
            setCareerId2(newId);
            updateUrl(careerId1, newId);
        }
    };

    const handleSwap = () => {
        setCareerId1(careerId2);
        setCareerId2(careerId1);
        updateUrl(careerId2, careerId1);
    };

    const profile1 = CAREER_COMPARISON_PROFILES[careerId1];
    const profile2 = CAREER_COMPARISON_PROFILES[careerId2];

    return (
        <AppLayout title="Compare Careers">
            <Head title="Compare"/>

            <div className="py-8 sm:py-16">
                <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
                    {/* Header */}
                    <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12 animate-fade-up">
                        <p className="font-heading text-xs sm:text-sm font-bold uppercase tracking-wider text-purple">
                            Decision helper
                        </p>
                        <h1 className="mt-2 font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-charcoal">
                            Side-by-Side{' '}
                            <span className="relative inline-block">
                                <span className="relative z-10 text-purple">Comparison</span>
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
                            </span>
                        </h1>
                        <p className="mt-4 font-sans text-sm sm:text-base text-muted leading-relaxed">
                            Torn between two tech paths? Compare coding intensity, everyday work,
                            tools, and beginner projects to see which feels like a natural fit.
                        </p>
                    </div>

                    {/* Interactive Career Selector */}
                    <div className="mb-10 sm:mb-12 animate-fade-up delay-100">
                        <CompareSelector
                            careerId1={careerId1}
                            careerId2={careerId2}
                            onChangeCareer1={handleSelectCareer1}
                            onChangeCareer2={handleSelectCareer2}
                            onSwap={handleSwap}
                        />
                    </div>

                    {/* Two Career Hero Cards Side by Side */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 mb-8 sm:mb-10 animate-fade-up delay-150">
                        <CompareHeroCard profile={profile1} label="Path 1" />
                        <CompareHeroCard profile={profile2} label="Path 2" />
                    </div>

                    {/* Comprehensive Comparison Matrix */}
                    <div className="mb-14 sm:mb-16 animate-fade-up delay-200">
                        <CompareMatrix profile1={profile1} profile2={profile2} />
                    </div>

                    {/* Bottom Encouragement CTA Banner */}
                    <div className="rounded-3xl border-2 border-charcoal bg-white p-6 sm:p-10 shadow-[4px_4px_0px_#29243A] text-center max-w-2xl mx-auto animate-fade-up delay-250">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border-2 border-charcoal bg-butter text-charcoal font-bold text-lg mb-3 shadow-[2px_2px_0px_#29243A]">
                            ✦
                        </span>
                        <h3 className="font-heading text-xl sm:text-2xl font-bold tracking-tight text-charcoal">
                            Still not sure which one fits your vibe?
                        </h3>
                        <p className="mt-2 font-sans text-xs sm:text-sm text-muted leading-relaxed">
                            Take our 8-question interest quiz. It maps your natural problem-solving
                            habits to the top 3 best matching IT careers.
                        </p>
                        <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
                            <Link
                                href={route('quiz')}
                                className="inline-flex items-center gap-2 rounded-full border-2 border-charcoal bg-purple px-6 py-2.5 font-heading text-sm font-bold text-white shadow-[2px_2px_0px_#29243A] transition-all hover:-translate-y-[1px] hover:shadow-[3px_3px_0px_#29243A]"
                            >
                                <span>Take the 8-Question Quiz</span>
                                <span>↗</span>
                            </Link>
                            <Link
                                href={route('careers')}
                                className="inline-flex items-center gap-2 rounded-full border-2 border-charcoal bg-cream px-5 py-2.5 font-heading text-sm font-bold text-charcoal shadow-[2px_2px_0px_#29243A] transition-all hover:-translate-y-[1px] hover:shadow-[3px_3px_0px_#29243A]"
                            >
                                <span>Browse All 8 Careers</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
