import { Link } from '@inertiajs/react';

interface QuizTopBarProps {
    onExitClick: () => void;
}

export default function QuizTopBar({ onExitClick }: QuizTopBarProps) {
    return (
        <header className="w-full">
            <div className="flex items-center justify-between py-5 sm:py-6">
                {/* Logo */}
                <Link
                    href={route('welcome')}
                    className="flex items-center gap-1 font-heading text-2xl font-bold tracking-tight text-charcoal transition-opacity hover:opacity-95"
                >
                    <span className="text-purple text-lg leading-none">✦</span>
                    <span className="leading-none">pathly</span>
                    <span className="text-purple leading-none">.</span>
                </Link>

                {/* Exit Quiz Pill Button */}
                <button
                    type="button"
                    onClick={onExitClick}
                    className="inline-flex items-center gap-2 rounded-full border-2 border-charcoal bg-white px-4 sm:px-5 py-2 font-heading text-xs sm:text-sm font-bold text-charcoal shadow-[2px_2px_0px_#29243A] transition-all hover:-translate-x-[1px] hover:-translate-y-[1px] hover:shadow-[3px_3px_0px_#29243A] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none cursor-pointer"
                >
                    <span className="text-base leading-none">✕</span>
                    <span>Exit quiz</span>
                </button>
            </div>
        </header>
    );
}

