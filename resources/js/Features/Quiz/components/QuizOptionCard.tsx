import { QuizOption } from '../types';
import { useAudio } from '@/Features/Audio/context/AudioContext';

interface QuizOptionCardProps {
    option: QuizOption;
    isSelected: boolean;
    onSelect: () => void;
}

const BADGE_COLOR_MAP: Record<QuizOption['badgeColor'], string> = {
    lavender: 'bg-lavender',
    mint: 'bg-mint',
    butter: 'bg-butter',
    peach: 'bg-peach',
};

export default function QuizOptionCard({
    option,
    isSelected,
    onSelect,
}: QuizOptionCardProps) {
    const { playClick } = useAudio();
    const defaultBadgeBg = BADGE_COLOR_MAP[option.badgeColor] || 'bg-lavender';

    const handleClick = () => {
        playClick();
        onSelect();
    };

    return (
        <button
            type="button"
            role="radio"
            aria-checked={isSelected}
            onClick={handleClick}
            className={`group relative flex items-center gap-4 rounded-2xl sm:rounded-3xl border-2 border-charcoal p-4 sm:p-5 text-left transition-all duration-200 outline-none select-none cursor-pointer ${
                isSelected
                    ? 'bg-lavender shadow-[4px_4px_0px_#29243A] -translate-x-[1px] -translate-y-[1px]'
                    : 'bg-white shadow-[2px_2px_0px_#29243A] hover:-translate-x-[1px] hover:-translate-y-[1px] hover:shadow-[4px_4px_0px_#29243A] active:translate-x-0 active:translate-y-0 active:shadow-[1px_1px_0px_#29243A]'
            }`}
        >
            {/* Letter Badge or Checkmark */}
            <div
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-charcoal font-heading text-base font-bold transition-all duration-200 shadow-[1px_1px_0px_#29243A] ${
                    isSelected
                        ? 'bg-purple text-white scale-105'
                        : `${defaultBadgeBg} text-charcoal group-hover:scale-105`
                }`}
            >
                {isSelected ? (
                    <svg
                        className="h-5 w-5 animate-pop"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                    >
                        <polyline points="20 6 9 17 4 12" />
                    </svg>
                ) : (
                    <span>{option.letter}</span>
                )}
            </div>

            {/* Answer Text */}
            <span
                className={`font-heading text-base sm:text-lg leading-snug tracking-tight text-charcoal transition-colors ${
                    isSelected ? 'font-bold' : 'font-semibold'
                }`}
            >
                {option.text}
            </span>
        </button>
    );
}

