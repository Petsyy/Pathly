import { Link } from '@inertiajs/react';
import { CAREER_PATHS } from '@/Features/Careers/data/careers';

export default function Footer() {
    return (
        <footer className="border-t-2 border-charcoal/15 bg-cream">
            <div className="mx-auto max-w-7xl px-4 py-12 sm:px-8 sm:py-16">
                <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
                    {/* Brand Column */}
                    <div className="md:col-span-5">
                        <Link
                            href={route('welcome')}
                            className="inline-flex items-center gap-1 font-heading text-2xl font-bold tracking-tight text-charcoal transition-opacity hover:opacity-90"
                        >
                            <span className="text-purple text-lg leading-none">✦</span>
                            <span className="leading-none">pathly</span>
                            <span className="text-purple leading-none">.</span>
                        </Link>

                        <p className="mt-4 max-w-sm font-sans text-sm leading-relaxed text-muted sm:text-base">
                            Pathly makes IT career exploration approachable, fun, and
                            actionable for students and beginners discovering their next steps
                            in tech.
                        </p>

                        <div className="mt-6 flex items-center gap-2">
                            <span className="inline-flex items-center gap-1 rounded-full border-2 border-charcoal bg-butter px-3 py-1 font-heading text-xs font-bold text-charcoal shadow-[1.5px_1.5px_0px_#29243A]">
                                ✦ Free for Students
                            </span>
                            <span className="inline-flex items-center gap-1 rounded-full border-2 border-charcoal bg-lavender px-3 py-1 font-heading text-xs font-bold text-charcoal shadow-[1.5px_1.5px_0px_#29243A]">
                                8 IT Paths
                            </span>
                        </div>
                    </div>

                    {/* Quick Navigation */}
                    <div className="md:col-span-3">
                        <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-charcoal">
                            Navigation
                        </h4>
                        <ul className="mt-4 space-y-2.5 font-sans text-sm font-semibold text-muted">
                            <li>
                                <Link
                                    href={route('welcome')}
                                    className="transition-colors hover:text-purple"
                                >
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href={route('careers')}
                                    className="transition-colors hover:text-purple"
                                >
                                    Explore Careers
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href={route('compare')}
                                    className="transition-colors hover:text-purple"
                                >
                                    Compare Careers
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href={route('how-it-works')}
                                    className="transition-colors hover:text-purple"
                                >
                                    How It Works
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href={route('quiz')}
                                    className="transition-colors hover:text-purple"
                                >
                                    Take the Career Quiz
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Career Specializations */}
                    <div className="md:col-span-4">
                        <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-charcoal">
                            Career Specializations
                        </h4>
                        <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 font-sans text-xs sm:text-sm font-medium text-muted">
                            {CAREER_PATHS.map((career) => (
                                <Link
                                    key={career.id}
                                    href={route('careers')}
                                    className="transition-colors hover:text-purple"
                                >
                                    {career.title}
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t-2 border-charcoal/10 pt-8 sm:flex-row">
                    <p className="font-sans text-xs font-semibold text-muted">
                        © {new Date().getFullYear()} Pathly. Guidance, not destiny. Explore at your own pace.
                    </p>

                    <p className="font-heading text-xs font-bold text-charcoal">
                        Crafted with <span className="text-purple">✦</span> for curious tech explorers
                    </p>
                </div>
            </div>
        </footer>
    );
}

