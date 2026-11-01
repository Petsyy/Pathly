import { useState, useRef, useEffect } from 'react';
import { useGamification } from '../context/GamificationContext';
import { Link } from '@inertiajs/react';

export default function XpPill() {
    const { state, currentLevel, nextLevel, levelProgressPercentage } = useGamification();
    const [isOpen, setIsOpen] = useState(false);
    const popoverRef = useRef<HTMLDivElement>(null);

    // Close on outside click
    useEffect(() => {
        function handleClickOutside(e: MouseEvent) {
            if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
                setIsOpen(false);
            }
        }
        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [isOpen]);

    const badgeColorMap = {
        butter: 'bg-butter',
        lavender: 'bg-lavender',
        mint: 'bg-mint',
        peach: 'bg-peach',
    }[currentLevel.badgeColor];

    return (
        <div className="relative" ref={popoverRef}>
            {/* XP Trigger Pill */}
            <button
                type="button"
                onClick={() => setIsOpen((prev) => !prev)}
                className="inline-flex items-center gap-2 rounded-full border-2 border-charcoal bg-white px-3 sm:px-3.5 py-1.5 font-heading text-xs font-bold text-charcoal shadow-[2px_2px_0px_#29243A] transition-all hover:-translate-x-[1px] hover:-translate-y-[1px] hover:shadow-[3px_3px_0px_#29243A] active:translate-x-0 active:translate-y-0 active:shadow-none cursor-pointer select-none"
                aria-expanded={isOpen}
                aria-label="View learning level and XP details"
            >
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-butter border border-charcoal text-[10px] text-charcoal font-bold shrink-0">
                    ✦
                </span>
                <span className="font-bold text-charcoal">
                    {state.totalXp} XP
                </span>
                <span className="hidden xl:inline text-charcoal/40 font-normal">|</span>
                <span className="hidden xl:inline font-bold text-purple truncate max-w-[120px]">
                    {currentLevel.title}
                </span>
                <span className="text-[10px] text-charcoal/60">▼</span>
            </button>

            {/* Popover Dropdown Card */}
            {isOpen && (
                <>
                    {/* Mobile Backdrop */}
                    <div
                        className="fixed inset-0 z-40 bg-charcoal/20 backdrop-blur-[1px] sm:hidden"
                        onClick={() => setIsOpen(false)}
                        aria-hidden="true"
                    />

                    <div className="fixed inset-x-4 top-16 z-50 max-h-[85vh] overflow-y-auto rounded-3xl border-2 border-charcoal bg-white p-5 shadow-[5px_5px_0px_#29243A] animate-in fade-in-50 zoom-in-95 duration-150 sm:absolute sm:inset-x-auto sm:right-0 sm:top-full sm:mt-2.5 sm:max-h-none sm:w-96">
                        {/* Header */}
                        <div className="flex items-start justify-between gap-3">
                        <div>
                            <div className="flex items-center gap-2">
                                <span
                                    className={`rounded-full border border-charcoal ${badgeColorMap} px-2.5 py-0.5 font-heading text-[11px] font-bold text-charcoal`}
                                >
                                    Level {currentLevel.level}
                                </span>
                                <h4 className="font-heading text-base font-bold text-charcoal">
                                    {currentLevel.title}
                                </h4>
                            </div>
                            <p className="mt-1 font-sans text-xs text-muted leading-relaxed">
                                {currentLevel.description}
                            </p>
                        </div>
                        <button
                            type="button"
                            onClick={() => setIsOpen(false)}
                            className="text-xs font-bold text-muted hover:text-charcoal px-1.5 py-0.5"
                        >
                            ✕
                        </button>
                    </div>

                    {/* Progress to next level */}
                    <div className="mt-4 pt-4 border-t-2 border-dashed border-charcoal/15">
                        <div className="flex items-center justify-between font-heading text-xs font-bold text-charcoal mb-1.5">
                            <span>Next: {nextLevel ? nextLevel.title : 'Max Level Reached!'}</span>
                            <span className="text-purple">
                                {nextLevel ? `${state.totalXp} / ${currentLevel.maxXp} XP` : `${state.totalXp} XP`}
                            </span>
                        </div>
                        {nextLevel && (
                            <div className="h-2.5 w-full rounded-full border border-charcoal bg-cream overflow-hidden">
                                <div
                                    className="h-full bg-purple transition-all duration-300"
                                    style={{ width: `${levelProgressPercentage}%` }}
                                />
                            </div>
                        )}
                    </div>

                    {/* Quick Stats Checklist */}
                    <div className="mt-4 space-y-2 font-sans text-xs">
                        <div className="flex items-center justify-between rounded-xl border border-charcoal/20 bg-cream/50 px-3 py-2">
                            <span className="font-medium text-charcoal">Career Interest Quiz</span>
                            {state.completedQuiz ? (
                                <span className="font-heading font-bold text-purple flex items-center gap-1">
                                    <span>✓ Completed</span>
                                    <span className="text-muted">(+100 XP)</span>
                                </span>
                            ) : (
                                <Link
                                    href={route('quiz')}
                                    onClick={() => setIsOpen(false)}
                                    className="font-heading font-bold text-purple underline hover:text-charcoal"
                                >
                                    Take Quiz (+100 XP)
                                </Link>
                            )}
                        </div>

                        <div className="flex items-center justify-between rounded-xl border border-charcoal/20 bg-cream/50 px-3 py-2">
                            <span className="font-medium text-charcoal">Careers Explored</span>
                            <span className="font-heading font-bold text-charcoal">
                                {state.exploredCareers.length} of 8 paths (+20 XP each)
                            </span>
                        </div>

                        <div className="flex items-center justify-between rounded-xl border border-charcoal/20 bg-cream/50 px-3 py-2">
                            <span className="font-medium text-charcoal">Learning Steps Checked</span>
                            <span className="font-heading font-bold text-charcoal">
                                {state.completedActivities.length} finished (+30 XP each)
                            </span>
                        </div>
                    </div>
                </div>
            </>
        )}
    </div>
);
}

