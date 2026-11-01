import { useState, useMemo } from 'react';
import { useGamification } from '../context/GamificationContext';
import { getBadges, getBadgeStats } from '../data/badges';
import { BadgeCategory } from '../types';
import BadgeCard from './BadgeCard';

interface BadgesShowcaseCardProps {
    className?: string;
}

export default function BadgesShowcaseCard({ className = '' }: BadgesShowcaseCardProps) {
    const { state } = useGamification();
    const [selectedCategory, setSelectedCategory] = useState<BadgeCategory>('all');
    const [isExpanded, setIsExpanded] = useState(false);

    // Compute live badge statuses from gamification state
    const rawBadges = useMemo(() => getBadges(state), [state]);
    const stats = useMemo(() => getBadgeStats(rawBadges), [rawBadges]);

    // Sort badges: Unlocked first, then locked/in-progress
    const sortedBadges = useMemo(() => {
        return [...rawBadges].sort((a, b) => {
            if (a.unlocked && !b.unlocked) return -1;
            if (!a.unlocked && b.unlocked) return 1;
            return 0;
        });
    }, [rawBadges]);

    // Filter badges based on selected category tab
    const filteredBadges = useMemo(() => {
        if (selectedCategory === 'all') return sortedBadges;
        return sortedBadges.filter((b) => b.category === selectedCategory);
    }, [sortedBadges, selectedCategory]);

    // Slice to top 4 when collapsed in 'all' view
    const displayedBadges = useMemo(() => {
        if (selectedCategory === 'all' && !isExpanded) {
            return filteredBadges.slice(0, 4);
        }
        return filteredBadges;
    }, [filteredBadges, selectedCategory, isExpanded]);

    const categories: { key: BadgeCategory; label: string }[] = [
        { key: 'all', label: `All (${stats.total})` },
        { key: 'quiz', label: 'Quiz' },
        { key: 'exploration', label: 'Exploration' },
        { key: 'roadmap', label: 'Roadmap' },
        { key: 'rank', label: 'Rank' },
    ];

    const canToggleExpand = selectedCategory === 'all' && filteredBadges.length > 4;

    return (
        <div
            className={`rounded-3xl border-2 border-charcoal bg-white p-6 sm:p-8 shadow-[4px_4px_0px_#29243A] space-y-6 ${className}`}
        >
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2">
                        <span className="font-heading text-xs font-bold uppercase tracking-wider text-purple">
                            Achievements & Milestones
                        </span>
                        <span className="text-purple text-xs select-none">✦</span>
                    </div>

                    <h3 className="mt-1 font-heading text-2xl font-bold tracking-tight text-charcoal">
                        Student Badges
                    </h3>

                    <p className="mt-1 font-sans text-xs sm:text-sm text-muted">
                        Earn milestone badges as you take the quiz, explore careers, and finish starter activities.
                    </p>
                </div>

                {/* Progress Counter Pill */}
                <div className="shrink-0">
                    <div className="inline-flex items-center gap-2 rounded-full border-2 border-charcoal bg-mint px-4 py-1.5 font-heading text-xs sm:text-sm font-bold text-charcoal shadow-[2px_2px_0px_#29243A]">
                        <span className="text-purple">✦</span>
                        <span>
                            {stats.unlocked} of {stats.total} Unlocked
                        </span>
                    </div>
                </div>
            </div>

            {/* Filter Tabs */}
            <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-charcoal/10">
                {categories.map((cat) => {
                    const isActive = selectedCategory === cat.key;
                    return (
                        <button
                            key={cat.key}
                            type="button"
                            onClick={() => {
                                setSelectedCategory(cat.key);
                                // If user picks a specific category, reset expand state so it is clean
                                if (cat.key !== 'all') {
                                    setIsExpanded(false);
                                }
                            }}
                            className={`rounded-full border border-charcoal px-3 py-1 font-heading text-xs font-bold transition-all cursor-pointer ${
                                isActive
                                    ? 'bg-purple text-white shadow-[1.5px_1.5px_0px_#29243A] -translate-y-0.5'
                                    : 'bg-cream text-charcoal hover:bg-butter shadow-[1px_1px_0px_#29243A]'
                            }`}
                        >
                            {cat.label}
                        </button>
                    );
                })}
            </div>

            {/* Badges Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {displayedBadges.map((badge) => (
                    <BadgeCard key={badge.id} badge={badge} />
                ))}
            </div>

            {/* Expand / Collapse Toggle for "All" view */}
            {canToggleExpand && (
                <div className="pt-2 text-center border-t border-charcoal/10">
                    <button
                        type="button"
                        onClick={() => setIsExpanded((prev) => !prev)}
                        className="inline-flex items-center gap-2 rounded-full border-2 border-charcoal bg-white px-5 py-2 font-heading text-xs font-bold text-charcoal shadow-[2px_2px_0px_#29243A] hover:bg-butter hover:-translate-y-0.5 hover:shadow-[3px_3px_0px_#29243A] transition-all cursor-pointer"
                    >
                        <span>
                            {isExpanded
                                ? 'Show fewer badges'
                                : `Show all ${stats.total} badges (${stats.total - displayedBadges.length} more)`}
                        </span>
                        <svg
                            className={`h-3.5 w-3.5 transition-transform duration-200 ${
                                isExpanded ? 'rotate-180' : ''
                            }`}
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                        >
                            <polyline points="6 9 12 15 18 9" />
                        </svg>
                    </button>
                </div>
            )}
        </div>
    );
}

