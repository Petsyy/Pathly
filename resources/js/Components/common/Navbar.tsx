import { useState, useEffect } from 'react';
import { Link, usePage } from '@inertiajs/react';
import Button from '@/Components/ui/Button';
import XpPill from '@/Features/Gamification/components/XpPill';
import AudioPlayerButton from '@/Features/Audio/components/AudioPlayerButton';
import UserMenu from './UserMenu';

interface NavLink {
    label: string;
    href: string;
    routeName: string;
}

const NAV_LINKS: NavLink[] = [
    { label: 'Home', href: '/', routeName: 'welcome' },
    { label: 'Explore Careers', href: '/careers', routeName: 'careers' },
    { label: 'Compare', href: '/compare', routeName: 'compare' },
    { label: 'How It Works', href: '/how-it-works', routeName: 'how-it-works' },
];

function WavyUnderline() {
    return (
        <svg
            className="absolute -bottom-2 left-0 w-full text-purple"
            height="6"
            viewBox="0 0 36 6"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
        >
            <path
                d="M1 3C4 1 8 1 12 3C16 5 20 5 24 3C28 1 32 1 35 3"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
            />
        </svg>
    );
}

export default function Navbar() {
    const { url } = usePage();
    const currentPath = url.split('?')[0];
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    // Close mobile menu on page navigation
    useEffect(() => {
        setIsMobileMenuOpen(false);
    }, [currentPath]);

    // Close on escape key
    useEffect(() => {
        function handleKeyDown(e: KeyboardEvent) {
            if (e.key === 'Escape') {
                setIsMobileMenuOpen(false);
            }
        }
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    function isActive(link: NavLink): boolean {
        if (link.routeName === 'welcome') return currentPath === '/';
        return currentPath === link.href;
    }

    return (
        <header className="relative w-full bg-cream z-40 border-b border-charcoal/5">
            <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 sm:py-5 lg:px-8">
                {/* Brand Logo */}
                <Link
                    href={route('welcome')}
                    className="flex items-center gap-1 font-heading text-2xl font-bold tracking-tight text-charcoal shrink-0 mr-4 sm:mr-6 lg:mr-8 transition-opacity hover:opacity-95"
                >
                    <span className="text-purple text-lg leading-none">✦</span>
                    <span className="leading-none">pathly</span>
                    <span className="text-purple leading-none">.</span>
                </Link>

                {/* Desktop Navigation Links */}
                <div className="hidden lg:flex items-center gap-6 xl:gap-8 font-sans text-[15px] font-semibold text-muted shrink-0">
                    {NAV_LINKS.map((link) => (
                        <div key={link.routeName} className="relative">
                            <Link
                                href={link.href}
                                className={`whitespace-nowrap transition-colors ${
                                    isActive(link)
                                        ? 'font-bold text-charcoal'
                                        : 'hover:text-charcoal'
                                }`}
                            >
                                {link.label}
                            </Link>
                            {isActive(link) && <WavyUnderline />}
                        </div>
                    ))}
                </div>

                {/* Actions & Mobile Menu Toggle */}
                <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
                    {/* Audio Player Controller (Lo-Fi Music & SFX) */}
                    <AudioPlayerButton />

                    {/* XP & Level Widget */}
                    <XpPill />

                    {/* Auth Status & Profile Menu */}
                    <UserMenu />

                    {/* Primary Button on Large Desktop */}
                    <div className="hidden xl:block shrink-0">
                        <Button href={route('quiz')} size="sm">
                            Find My Path
                        </Button>
                    </div>

                    {/* Mobile Hamburger Toggle Button */}
                    <button
                        type="button"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="inline-flex lg:hidden items-center justify-center h-10 w-10 rounded-xl border-2 border-charcoal bg-white text-charcoal shadow-[2px_2px_0px_#29243A] transition-all hover:bg-lavender active:translate-x-[1px] active:translate-y-[1px] active:shadow-none cursor-pointer"
                        aria-expanded={isMobileMenuOpen}
                        aria-label="Toggle navigation menu"
                    >
                        {isMobileMenuOpen ? (
                            <svg
                                className="h-5 w-5"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <line x1="18" y1="6" x2="6" y2="18" />
                                <line x1="6" y1="6" x2="18" y2="18" />
                            </svg>
                        ) : (
                            <svg
                                className="h-5 w-5"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <line x1="4" y1="7" x2="20" y2="7" />
                                <line x1="4" y1="12" x2="20" y2="12" />
                                <line x1="4" y1="17" x2="20" y2="17" />
                            </svg>
                        )}
                    </button>
                </div>
            </nav>

            {/* Mobile & Tablet Navigation Dropdown Menu */}
            {isMobileMenuOpen && (
                <div className="lg:hidden border-t-2 border-charcoal/10 bg-cream px-5 pt-3 pb-6 shadow-lg animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="flex flex-col gap-2">
                        {NAV_LINKS.map((link) => {
                            const active = isActive(link);
                            return (
                                <Link
                                    key={link.routeName}
                                    href={link.href}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className={`flex items-center justify-between rounded-xl px-4 py-3 font-heading text-base font-bold transition-all ${
                                        active
                                            ? 'border-2 border-charcoal bg-lavender text-charcoal shadow-[2px_2px_0px_#29243A]'
                                            : 'text-charcoal hover:bg-white hover:text-purple'
                                    }`}
                                >
                                    <span>{link.label}</span>
                                    {active ? (
                                        <span className="text-purple text-sm">✦ active</span>
                                    ) : (
                                        <span className="text-muted text-sm">→</span>
                                    )}
                                </Link>
                            );
                        })}

                        {/* Mobile Find My Path CTA */}
                        <div className="mt-3 pt-3 border-t border-charcoal/10">
                            <Button
                                href={route('quiz')}
                                size="md"
                                className="w-full justify-center"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                <span>Find My Path</span>
                                <span>↗</span>
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
}

