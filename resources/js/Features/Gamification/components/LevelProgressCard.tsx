import { useGamification } from '../context/GamificationContext';

interface LevelProgressCardProps {
    className?: string;
}

export default function LevelProgressCard({ className = '' }: LevelProgressCardProps) {
    const { currentLevel, nextLevel, levelProgressPercentage, state } = useGamification();

    const badgeColorClass = {
        butter: 'bg-butter',
        lavender: 'bg-lavender',
        mint: 'bg-mint',
        peach: 'bg-peach',
    }[currentLevel.badgeColor] || 'bg-butter';

    return (
        <div className={`rounded-3xl border-2 border-charcoal bg-white p-6 sm:p-8 shadow-[4px_4px_0px_#29243A] space-y-4 ${className}`}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2">
                        <span className="font-heading text-xs font-bold uppercase tracking-wider text-purple">
                            Learning Journey
                        </span>
                        <span className="text-purple text-xs select-none">✦</span>
                    </div>
                    <div className="flex items-center gap-2.5 mt-1">
                        <span className={`rounded-full border border-charcoal ${badgeColorClass} px-3 py-0.5 font-heading text-xs font-bold text-charcoal shadow-[1px_1px_0px_#29243A]`}>
                            Level {currentLevel.level}: {currentLevel.title}
                        </span>
                    </div>
                    <p className="font-sans text-xs text-muted mt-1">
                        {currentLevel.description}
                    </p>
                </div>

                <div className="sm:text-right">
                    <span className="font-heading text-2xl sm:text-3xl font-bold text-charcoal">
                        {state.totalXp} XP
                    </span>
                    <span className="block font-sans text-[11px] font-bold text-muted uppercase">
                        Total Accumulated
                    </span>
                </div>
            </div>

            {/* Clean Progress Bar towards Next Milestone */}
            <div className="pt-2 border-t border-charcoal/10 space-y-2">
                <div className="flex justify-between text-xs font-bold text-charcoal">
                    <span>Rank Progress</span>
                    <span className="text-muted">
                        {nextLevel
                            ? `${nextLevel.minXp - state.totalXp} XP needed for ${nextLevel.title}`
                            : 'Maximum Rank achieved! 🏆'}
                    </span>
                </div>

                <div className="h-3 w-full overflow-hidden rounded-full border-2 border-charcoal bg-cream">
                    <div
                        className="h-full bg-purple transition-all duration-300"
                        style={{ width: `${Math.min(100, Math.max(6, levelProgressPercentage))}%` }}
                    />
                </div>
            </div>
        </div>
    );
}

