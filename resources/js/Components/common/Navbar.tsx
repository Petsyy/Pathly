import { Link } from '@inertiajs/react';
import Button from '@/Components/ui/Button';

export default function Navbar() {
    return (
        <header className="w-full bg-cream">
            <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 sm:px-8">
                <Link
                    href={route('welcome')}
                    className="flex items-center gap-1 font-heading text-2xl font-bold tracking-tight text-charcoal transition-opacity hover:opacity-95"
                >
                    <span className="text-purple text-lg leading-none">✦</span>
                    <span className="leading-none">pathly</span>
                    <span className="text-purple leading-none">.</span>
                </Link>

                <div className="hidden md:flex items-center gap-8 font-sans text-[15px] font-semibold text-muted">
                    <div className="relative font-bold text-charcoal">
                        <Link href={route('welcome')}>Home</Link>
                        <svg
                            className="absolute -bottom-2 left-0 w-full text-purple"
                            height="6"
                            viewBox="0 0 36 6"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M1 3C4 1 8 1 12 3C16 5 20 5 24 3C28 1 32 1 35 3"
                                stroke="currentColor"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                            />
                        </svg>
                    </div>

                    <a
                        href="#explore-careers"
                        className="transition-colors hover:text-charcoal"
                    >
                        Explore Careers
                    </a>
                    <a
                        href="#how-it-works"
                        className="transition-colors hover:text-charcoal"
                    >
                        How It Works
                    </a>
                </div>

                {/* Primary Action Button */}
                <div className="flex items-center gap-3">
                    <Button href={route('welcome')}>Find My Path</Button>
                </div>
            </nav>
        </header>
    );
}

