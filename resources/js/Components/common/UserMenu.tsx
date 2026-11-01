import { useState, useRef, useEffect } from 'react';
import { Link, router, usePage } from '@inertiajs/react';
import { PageProps } from '@/types';
import { useGamification } from '@/Features/Gamification/context/GamificationContext';

export default function UserMenu() {
    const { auth } = usePage<PageProps>().props;
    const user = auth?.user;
    const { currentLevel, state } = useGamification();
    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function handleClickOutside(e: MouseEvent) {
            if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
                setIsOpen(false);
            }
        }
        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [isOpen]);

    if (!user) {
        return (
            <div className="flex items-center gap-3">
                <Link
                    href={route('login')}
                    className="hidden sm:inline-flex items-center font-heading text-xs sm:text-sm font-bold text-charcoal hover:text-purple transition-colors px-2 py-1"
                >
                    Log In
                </Link>
                <Link
                    href={route('register')}
                    className="inline-flex sm:hidden items-center rounded-full border-2 border-charcoal bg-white px-3 py-1 font-heading text-xs font-bold text-charcoal shadow-[2px_2px_0px_#29243A]"
                >
                    Sign In
                </Link>
            </div>
        );
    }

    const initial = user.name ? user.name.charAt(0).toUpperCase() : 'U';

    const handleLogout = () => {
        router.post(route('logout'));
    };

    return (
        <div className="relative" ref={menuRef}>
            <button
                type="button"
                onClick={() => setIsOpen((prev) => !prev)}
                className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border-2 border-charcoal bg-white px-2.5 sm:px-3 py-1.5 font-heading text-xs font-bold text-charcoal shadow-[2px_2px_0px_#29243A] hover:-translate-y-[1px] hover:shadow-[3px_3px_0px_#29243A] active:translate-y-0 active:shadow-none transition-all cursor-pointer shrink-0"
                aria-expanded={isOpen}
            >
                <span className="flex h-6 w-6 items-center justify-center rounded-full border border-charcoal bg-mint text-charcoal font-bold text-xs shrink-0">
                    {initial}
                </span>
                <span className="hidden sm:inline font-bold text-charcoal max-w-[100px] truncate">
                    {user.name}
                </span>
                <span className="text-[10px] text-charcoal/60">▼</span>
            </button>

            {/* Dropdown Menu */}
            {isOpen && (
                <div className="absolute right-0 mt-2.5 w-64 max-w-[calc(100vw-32px)] rounded-3xl border-2 border-charcoal bg-white p-4 shadow-[5px_5px_0px_#29243A] z-50 animate-in fade-in-50 zoom-in-95 duration-150">
                    <div className="pb-3 border-b-2 border-dashed border-charcoal/15">
                        <p className="font-heading text-sm font-bold text-charcoal truncate">
                            {user.name}
                        </p>
                        <p className="font-sans text-xs text-muted truncate">
                            {user.email}
                        </p>
                        <div className="mt-2 flex items-center gap-1.5">
                            <span className="rounded-full border border-charcoal bg-butter px-2 py-0.5 font-heading text-[10px] font-bold text-charcoal">
                                Level {currentLevel.level}: {currentLevel.title}
                            </span>
                            <span className="font-heading text-xs font-bold text-purple">
                                {state.totalXp} XP
                            </span>
                        </div>
                    </div>

                    <div className="py-2 space-y-1 font-sans text-xs font-bold">
                        <Link
                            href={route('profile')}
                            onClick={() => setIsOpen(false)}
                            className="flex items-center justify-between rounded-xl px-3 py-2 text-charcoal hover:bg-lavender/50 transition-colors"
                        >
                            <span className="flex items-center gap-2">
                                <span className="text-purple">✦</span>
                                <span>My Student Profile</span>
                            </span>
                            <span className="text-purple">→</span>
                        </Link>
                        <Link
                            href={route('quiz.results')}
                            onClick={() => setIsOpen(false)}
                            className="flex items-center justify-between rounded-xl px-3 py-2 text-charcoal hover:bg-cream transition-colors"
                        >
                            <span>Saved Career Matches</span>
                            <span className="text-purple">↗</span>
                        </Link>
                        <Link
                            href={route('careers')}
                            onClick={() => setIsOpen(false)}
                            className="flex items-center justify-between rounded-xl px-3 py-2 text-charcoal hover:bg-cream transition-colors"
                        >
                            <span>Explore Careers</span>
                            <span className="text-purple">↗</span>
                        </Link>
                    </div>

                    <div className="pt-2 border-t-2 border-dashed border-charcoal/15">
                        <button
                            type="button"
                            onClick={handleLogout}
                            className="w-full flex items-center justify-between rounded-xl px-3 py-2 font-heading text-xs font-bold text-red-600 hover:bg-peach/30 transition-colors cursor-pointer"
                        >
                            <span>Log Out</span>
                            <span>→</span>
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

