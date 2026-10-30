import { useGamification } from '@/Features/Gamification/context/GamificationContext';

interface InteractiveChecklistCardProps {
    careerId: string;
    sectionKey: 'steps' | 'projects';
    title: string;
    items: string[];
    cardColor?: 'white' | 'butter' | 'lavender';
    checkBadgeColor?: string;
    className?: string;
}

export default function InteractiveChecklistCard({
    careerId,
    sectionKey,
    title,
    items,
    cardColor = 'white',
    checkBadgeColor = 'bg-mint',
    className = '',
}: InteractiveChecklistCardProps) {
    const { isActivityCompleted, toggleActivity } = useGamification();

    const completedCount = items.filter((_, idx) =>
        isActivityCompleted(`${careerId}-${sectionKey}-${idx}`),
    ).length;

    const totalCount = items.length;
    const progressPct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
    const isAllDone = totalCount > 0 && completedCount === totalCount;

    const bgClasses = {
        white: 'bg-white',
        butter: 'bg-butter',
        lavender: 'bg-lavender',
    }[cardColor];

    return (
        <div
            className={`rounded-[1.75rem] sm:rounded-3xl border-2 border-charcoal ${bgClasses} p-6 sm:p-7 shadow-[4px_4px_0px_#29243A] transition-all duration-300 hover:-translate-y-1 hover:shadow-[6px_6px_0px_#29243A] flex flex-col justify-between ${className}`}
        >
            <div>
                {/* Header with Title and XP Badge */}
                <div className="flex items-start justify-between gap-3 mb-4">
                    <div>
                        <div className="flex items-center gap-2">
                            <h3 className="font-heading text-xl sm:text-2xl font-bold text-charcoal tracking-tight">
                                {title}
                            </h3>
                            {isAllDone && (
                                <span className="rounded-full border border-charcoal bg-mint px-2 py-0.5 font-heading text-[10px] font-bold text-charcoal">
                                    ✦ Completed
                                </span>
                            )}
                        </div>
                        <p className="mt-0.5 font-sans text-xs text-muted">
                            Click items as you finish them to track your roadmap.
                        </p>
                    </div>

                    <span className="shrink-0 rounded-full border border-charcoal bg-white/90 px-2.5 py-1 font-heading text-[11px] font-bold text-charcoal shadow-[1px_1px_0px_#29243A]">
                        +30 XP each
                    </span>
                </div>

                {/* Progress Bar */}
                <div className="mb-5 pb-4 border-b-2 border-dashed border-charcoal/15">
                    <div className="flex items-center justify-between font-heading text-xs font-bold text-charcoal/80 mb-1.5">
                        <span>Progress</span>
                        <span>
                            {completedCount} of {totalCount} ({progressPct}%)
                        </span>
                    </div>
                    <div className="h-2 w-full rounded-full border border-charcoal bg-cream overflow-hidden">
                        <div
                            className="h-full bg-purple transition-all duration-300"
                            style={{ width: `${progressPct}%` }}
                        />
                    </div>
                </div>

                {/* Interactive Checklist Items */}
                <div className="space-y-3">
                    {items.map((item, index) => {
                        const activityId = `${careerId}-${sectionKey}-${index}`;
                        const isDone = isActivityCompleted(activityId);

                        return (
                            <button
                                key={activityId}
                                type="button"
                                onClick={() => toggleActivity(activityId, item)}
                                className={`w-full flex items-start gap-3 rounded-2xl border-2 p-3 text-left transition-all duration-200 cursor-pointer ${
                                    isDone
                                        ? 'border-charcoal bg-white/95 shadow-[1.5px_1.5px_0px_#29243A]'
                                        : 'border-charcoal/30 bg-cream/50 hover:border-charcoal hover:bg-white shadow-none hover:shadow-[2px_2px_0px_#29243A] hover:-translate-y-0.5'
                                }`}
                            >
                                {/* Custom Checkbox */}
                                <div
                                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border-2 border-charcoal text-charcoal transition-all mt-0.5 ${
                                        isDone ? checkBadgeColor : 'bg-white'
                                    }`}
                                >
                                    {isDone && (
                                        <svg
                                            className="h-3.5 w-3.5 animate-in zoom-in-75 duration-150"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="3.2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            aria-hidden="true"
                                        >
                                            <polyline points="20 6 9 17 4 12" />
                                        </svg>
                                    )}
                                </div>

                                <div className="flex-1 min-w-0">
                                    <p
                                        className={`font-sans text-sm font-semibold leading-snug transition-all ${
                                            isDone
                                                ? 'text-charcoal/60 line-through decoration-charcoal/40'
                                                : 'text-charcoal'
                                        }`}
                                    >
                                        {item}
                                    </p>
                                </div>

                                {isDone && (
                                    <span className="shrink-0 font-heading text-[10px] font-bold text-purple uppercase">
                                        +30 XP
                                    </span>
                                )}
                            </button>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}

