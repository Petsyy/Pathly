import { Badge } from '../types';
import BadgeIcon from './BadgeIcon';

interface BadgeCardProps {
    badge: Badge;
}

const BADGE_COLOR_STYLES = {
    butter: {
        bg: 'bg-[#FFFDE8]',
        iconBg: 'bg-butter text-charcoal',
        accentText: 'text-charcoal',
    },
    lavender: {
        bg: 'bg-[#F4EEFD]',
        iconBg: 'bg-lavender text-purple',
        accentText: 'text-purple',
    },
    mint: {
        bg: 'bg-[#EBFBF3]',
        iconBg: 'bg-mint text-charcoal',
        accentText: 'text-charcoal',
    },
    peach: {
        bg: 'bg-[#FFF2EB]',
        iconBg: 'bg-peach text-charcoal',
        accentText: 'text-charcoal',
    },
};

export default function BadgeCard({ badge }: BadgeCardProps) {
    const style = BADGE_COLOR_STYLES[badge.color] || BADGE_COLOR_STYLES.butter;
    const progressPercent = Math.min(
        100,
        Math.max(0, Math.round((badge.currentValue / badge.targetValue) * 100))
    );

    if (badge.unlocked) {
        return (
            <div
                className={`relative flex flex-col justify-between rounded-2xl border-2 border-charcoal ${style.bg} p-4 sm:p-5 shadow-[3px_3px_0px_#29243A] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#29243A]`}
            >
                <div>
                    {/* Header: Icon & Unlocked Pill */}
                    <div className="flex items-center justify-between gap-2">
                        <div
                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-charcoal ${style.iconBg} shadow-[1.5px_1.5px_0px_#29243A]`}
                        >
                            <BadgeIcon type={badge.iconType} className="h-5 w-5" />
                        </div>

                        <span className="inline-flex items-center gap-1 rounded-full border border-charcoal bg-white px-2.5 py-0.5 font-heading text-[11px] font-bold text-charcoal shadow-[1px_1px_0px_#29243A]">
                            <span className="text-purple">✦</span>
                            <span>Unlocked</span>
                        </span>
                    </div>

                    {/* Title & Description */}
                    <div className="mt-3.5">
                        <h4 className="font-heading text-base font-bold text-charcoal leading-snug">
                            {badge.title}
                        </h4>
                        <p className="mt-1 font-sans text-xs text-charcoal/80 leading-relaxed">
                            {badge.description}
                        </p>
                    </div>
                </div>

                {/* Progress Footer */}
                <div className="mt-4 pt-3 border-t border-charcoal/10 flex items-center justify-between text-[11px] font-bold">
                    <span className="font-heading uppercase tracking-wider text-charcoal/70">
                        {badge.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-purple">
                        <svg
                            className="h-3.5 w-3.5 text-purple"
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
                        <span>{badge.progressText}</span>
                    </span>
                </div>
            </div>
        );
    }

    // Locked Badge State
    return (
        <div className="relative flex flex-col justify-between rounded-2xl border-2 border-dashed border-charcoal/30 bg-white/70 p-4 sm:p-5 transition-colors hover:border-charcoal/50">
            <div>
                {/* Header: Muted Icon & Locked Pill */}
                <div className="flex items-center justify-between gap-2">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-charcoal/30 bg-charcoal/5 text-charcoal/40">
                        <BadgeIcon type={badge.iconType} className="h-5 w-5 opacity-40" />
                    </div>

                    <span className="inline-flex items-center gap-1 rounded-full border border-charcoal/20 bg-charcoal/5 px-2.5 py-0.5 font-heading text-[11px] font-bold text-muted">
                        <svg
                            className="h-3 w-3 text-muted"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                        >
                            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                        </svg>
                        <span>Locked</span>
                    </span>
                </div>

                {/* Title & Description */}
                <div className="mt-3.5">
                    <h4 className="font-heading text-base font-bold text-charcoal/70 leading-snug">
                        {badge.title}
                    </h4>
                    <p className="mt-1 font-sans text-xs text-muted leading-relaxed">
                        {badge.description}
                    </p>
                </div>
            </div>

            {/* Progress Bar & Status */}
            <div className="mt-4 pt-3 border-t border-charcoal/10 space-y-1.5">
                <div className="flex justify-between text-[11px] font-bold text-muted">
                    <span className="uppercase tracking-wider">{badge.category}</span>
                    <span>{badge.progressText}</span>
                </div>

                <div className="h-2 w-full overflow-hidden rounded-full border border-charcoal/20 bg-cream">
                    <div
                        className="h-full bg-purple/60 transition-all duration-300"
                        style={{ width: `${progressPercent}%` }}
                    />
                </div>
            </div>
        </div>
    );
}

