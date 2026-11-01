import { Link } from '@inertiajs/react';
import { POPULAR_COMPARISONS } from '@/Features/Compare/data/comparisonData';
import { CAREER_COMPARISON_PROFILES } from '@/Features/Compare/data/comparisonData';
import { CAREER_PATHS } from '@/Features/Careers/data/careers';
import RevealOnScroll from '@/Components/common/RevealOnScroll';

export default function CompareSection() {
    const profile1 = CAREER_COMPARISON_PROFILES['software-development'];
    const profile2 = CAREER_COMPARISON_PROFILES['ui-ux-design'];

    const career1 = CAREER_PATHS.find((c) => c.id === profile1.id);
    const career2 = CAREER_PATHS.find((c) => c.id === profile2.id);

    return (
        <section id="compare-preview" className="relative scroll-mt-10 py-10 sm:py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-8">
                {/* Main Feature Container */}
                <RevealOnScroll>
                    <div className="relative overflow-hidden rounded-[2rem] border-2 border-charcoal bg-white p-6 shadow-[5px_5px_0px_#29243A] sm:rounded-[2.5rem] sm:p-12 lg:p-14">
                    {/* Decorative Sparkles */}
                    <span className="absolute top-5 right-6 select-none text-purple text-2xl font-bold">
                        ✦
                    </span>
                    <span className="absolute bottom-5 left-6 select-none text-butter text-xl font-bold">
                        ✦
                    </span>

                    {/* Section Header */}
                    <div className="max-w-2xl">
                        <p className="font-heading text-sm font-semibold tracking-wide text-purple sm:text-base">
                            the decision helper
                        </p>
                        <h2 className="mt-1 font-heading text-3xl font-bold tracking-tight text-charcoal sm:text-4xl lg:text-[46px] lg:leading-[1.15]">
                            Torn between two paths? <br className="hidden sm:inline" />
                            Compare them{' '}
                            <span className="relative inline-block text-purple">
                                side by side.
                                <svg
                                    className="absolute -bottom-2 left-0 w-full text-purple/30"
                                    height="8"
                                    viewBox="0 0 100 8"
                                    fill="none"
                                    preserveAspectRatio="none"
                                >
                                    <path
                                        d="M0 5C25 1 50 7 75 3C87.5 1 95 6 100 4"
                                        stroke="currentColor"
                                        strokeWidth="3"
                                        strokeLinecap="round"
                                    />
                                </svg>
                            </span>
                        </h2>
                        <p className="mt-3.5 font-sans text-sm sm:text-base leading-relaxed text-muted">
                            Not sure if you want to write backend logic or design intuitive screens?
                            Compare the coding intensity, daily tasks, tools, and starter projects in one clear view.
                        </p>
                    </div>

                    {/* Side-by-Side Visual Preview Card */}
                    <div className="mt-8 sm:mt-12 grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-5">
                        {/* Left Preview: Software Development */}
                        <div className="group rounded-3xl border-2 border-charcoal bg-lavender/40 p-5 sm:p-6 shadow-[3px_3px_0px_#29243A] transition-all duration-300 hover:-translate-y-1 hover:shadow-[5px_5px_0px_#29243A]">
                            <div className="flex items-center justify-between mb-3">
                                <span className="rounded-full border border-charcoal bg-white px-2.5 py-0.5 font-heading text-[11px] font-bold uppercase tracking-wider text-charcoal">
                                    {profile1.persona}
                                </span>
                                <span className="rounded-full border border-charcoal bg-purple px-2 py-0.5 font-heading text-[10px] font-bold text-white">
                                    {profile1.codingIntensity.level} Coding
                                </span>
                            </div>

                            <div className="flex items-center gap-3.5 mb-3">
                                <div className="flex h-12 w-12 shrink-0 -rotate-2 items-center justify-center rounded-2xl border-2 border-charcoal bg-white text-charcoal shadow-[2px_2px_0px_#29243A] transition-transform duration-300 group-hover:rotate-0 group-hover:scale-110">
                                    {career1?.icon}
                                </div>
                                <div>
                                    <h4 className="font-heading text-xl font-bold text-charcoal">
                                        {profile1.title}
                                    </h4>
                                    <p className="font-sans text-xs text-charcoal/80">
                                        Building apps with code & logic
                                    </p>
                                </div>
                            </div>

                            <div className="space-y-2 mt-4 pt-4 border-t-2 border-dashed border-charcoal/15 font-sans text-xs text-charcoal">
                                <div className="flex items-start gap-2">
                                    <span className="font-heading font-bold text-charcoal shrink-0">Daily:</span>
                                    <span>Writing and debugging code behind websites and apps.</span>
                                </div>
                                <div className="flex items-start gap-2">
                                    <span className="font-heading font-bold text-charcoal shrink-0">Tools:</span>
                                    <span>VS Code, Git, JavaScript, Python, React</span>
                                </div>
                            </div>
                        </div>

                        {/* Middle VS Badge */}
                        <div className="flex md:flex-col items-center justify-center">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-charcoal bg-butter font-heading text-sm font-bold text-charcoal shadow-[3px_3px_0px_#29243A] transition-transform duration-300 hover:scale-110 hover:rotate-6 cursor-default select-none">
                                VS
                            </div>
                        </div>

                        {/* Right Preview: UI/UX Design */}
                        <div className="group rounded-3xl border-2 border-charcoal bg-peach/40 p-5 sm:p-6 shadow-[3px_3px_0px_#29243A] transition-all duration-300 hover:-translate-y-1 hover:shadow-[5px_5px_0px_#29243A]">
                            <div className="flex items-center justify-between mb-3">
                                <span className="rounded-full border border-charcoal bg-white px-2.5 py-0.5 font-heading text-[11px] font-bold uppercase tracking-wider text-charcoal">
                                    {profile2.persona}
                                </span>
                                <span className="rounded-full border border-charcoal bg-mint px-2 py-0.5 font-heading text-[10px] font-bold text-charcoal">
                                    {profile2.codingIntensity.level}
                                </span>
                            </div>

                            <div className="flex items-center gap-3.5 mb-3">
                                <div className="flex h-12 w-12 shrink-0 rotate-2 items-center justify-center rounded-2xl border-2 border-charcoal bg-white text-charcoal shadow-[2px_2px_0px_#29243A] transition-transform duration-300 group-hover:rotate-0 group-hover:scale-110">
                                    {career2?.icon}
                                </div>
                                <div>
                                    <h4 className="font-heading text-xl font-bold text-charcoal">
                                        {profile2.title}
                                    </h4>
                                    <p className="font-sans text-xs text-charcoal/80">
                                        Designing seamless user experiences
                                    </p>
                                </div>
                            </div>

                            <div className="space-y-2 mt-4 pt-4 border-t-2 border-dashed border-charcoal/15 font-sans text-xs text-charcoal">
                                <div className="flex items-start gap-2">
                                    <span className="font-heading font-bold text-charcoal shrink-0">Daily:</span>
                                    <span>Wireframing, sketching, and testing interactive prototypes.</span>
                                </div>
                                <div className="flex items-start gap-2">
                                    <span className="font-heading font-bold text-charcoal shrink-0">Tools:</span>
                                    <span>Figma, FigJam, User Testing, Pen & Paper</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Quick Comparisons & CTA Button */}
                    <div className="mt-8 pt-6 border-t-2 border-dashed border-charcoal/15 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                        <div className="flex flex-wrap items-center gap-2">
                            <span className="font-heading text-xs font-bold text-muted uppercase tracking-wider mr-1">
                                Quick Compare:
                            </span>
                            {POPULAR_COMPARISONS.map((p) => (
                                <Link
                                    key={p.title}
                                    href={`/compare?c1=${p.career1}&c2=${p.career2}`}
                                    className="rounded-full border-2 border-charcoal bg-cream px-3 py-1 font-heading text-xs font-bold text-charcoal shadow-[1px_1px_0px_#29243A] transition-all hover:-translate-y-[1px] hover:bg-butter"
                                >
                                    {p.title}
                                </Link>
                            ))}
                        </div>

                        <Link
                            href={route('compare')}
                            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border-2 border-charcoal bg-purple px-6 py-3 font-heading text-sm font-bold text-white shadow-[3px_3px_0px_#29243A] transition-all hover:-translate-y-[1px] hover:shadow-[4px_4px_0px_#29243A] cursor-pointer"
                        >
                            <span>Open Comparison Tool</span>
                            <span>↗</span>
                        </Link>
                    </div>
                </div>
            </RevealOnScroll>
        </div>
    </section>
    );
}

