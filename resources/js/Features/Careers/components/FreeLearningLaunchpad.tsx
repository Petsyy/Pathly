import { FreeLearningResource } from '../types';

interface FreeLearningLaunchpadProps {
    resources: FreeLearningResource[];
    careerTitle: string;
}

const COLOR_ACCENTS: Record<string, { bg: string; badge: string }> = {
    butter: { bg: 'bg-[#FFFDE8]', badge: 'bg-butter text-charcoal' },
    lavender: { bg: 'bg-[#F4EEFD]', badge: 'bg-lavender text-charcoal' },
    mint: { bg: 'bg-[#EBFBF3]', badge: 'bg-mint text-charcoal' },
    peach: { bg: 'bg-[#FFF2EB]', badge: 'bg-peach text-charcoal' },
};

export default function FreeLearningLaunchpad({
    resources,
    careerTitle,
}: FreeLearningLaunchpadProps) {
    if (!resources || resources.length === 0) return null;

    return (
        <section className="mt-8 sm:mt-12">
            {/* Section Header */}
            <div className="mb-6">
                <div className="inline-flex items-center gap-1.5 rounded-full border border-charcoal bg-mint px-3 py-1 font-heading text-xs font-bold uppercase tracking-wider text-charcoal shadow-[1px_1px_0px_#29243A]">
                    <span className="text-purple">✦</span>
                    <span>Free Learning Launchpad</span>
                </div>

                <h2 className="mt-2 font-heading text-2xl sm:text-3xl font-bold tracking-tight text-charcoal">
                    Where to start learning for free
                </h2>

                <p className="mt-1.5 max-w-2xl font-sans text-sm sm:text-base leading-relaxed text-muted">
                    You don't need expensive bootcamps or paid subscriptions to explore{' '}
                    <span className="font-bold text-charcoal">{careerTitle}</span>. These are verified,
                    globally respected free courses, interactive coding sandboxes, and documentation
                    tracks handpicked for beginners.
                </p>
            </div>

            {/* 3-Column Resource Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {resources.map((resource) => {
                    const colorStyle =
                        COLOR_ACCENTS[resource.color || 'lavender'] || COLOR_ACCENTS.lavender;

                    return (
                        <a
                            key={resource.title}
                            href={resource.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`group relative flex flex-col justify-between rounded-[1.75rem] border-2 border-charcoal ${colorStyle.bg} p-5 sm:p-6 shadow-[3.5px_3.5px_0px_#29243A] transition-all duration-200 hover:-translate-y-1 hover:shadow-[5px_5px_0px_#29243A] text-left`}
                        >
                            <div>
                                {/* Top Badges: Provider & Type */}
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <span className="inline-block rounded-md border border-charcoal bg-white px-2 py-0.5 font-sans text-[11px] font-bold text-charcoal shadow-[1px_1px_0px_#29243A]">
                                        {resource.provider}
                                    </span>

                                    <span
                                        className={`rounded-full border border-charcoal px-2.5 py-0.5 font-heading text-[11px] font-bold uppercase tracking-wider shadow-[1px_1px_0px_#29243A] ${colorStyle.badge}`}
                                    >
                                        {resource.type}
                                    </span>
                                </div>

                                {/* Title */}
                                <h3 className="mt-3.5 font-heading text-lg font-bold text-charcoal leading-snug group-hover:text-purple transition-colors">
                                    {resource.title}
                                </h3>

                                {/* Tag Pill */}
                                <div className="mt-2">
                                    <span className="inline-flex items-center gap-1 rounded-full border border-charcoal/20 bg-white/80 px-2 py-0.5 font-sans text-[11px] font-bold text-charcoal">
                                        <span className="text-purple">✦</span>
                                        <span>{resource.tag}</span>
                                    </span>
                                </div>

                                {/* Description */}
                                <p className="mt-3 font-sans text-xs sm:text-sm text-charcoal/80 leading-relaxed">
                                    {resource.description}
                                </p>
                            </div>

                            {/* Card Footer: Time-to-Complete & Launch Button */}
                            <div className="mt-5 pt-3.5 border-t border-charcoal/15 space-y-3">
                                {/* Time-to-Complete Estimate */}
                                <div className="flex items-center gap-1.5 text-xs font-bold text-charcoal/80">
                                    <svg
                                        className="h-3.5 w-3.5 text-purple shrink-0"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2.2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        aria-hidden="true"
                                    >
                                        <circle cx="12" cy="12" r="10" />
                                        <polyline points="12 6 12 12 16 14" />
                                    </svg>
                                    <span className="font-heading uppercase tracking-wider text-[10px] text-muted">
                                        Estimated Time:
                                    </span>
                                    <span className="font-sans text-xs text-charcoal">
                                        {resource.timeEstimate}
                                    </span>
                                </div>

                                {/* Action Button */}
                                <div className="inline-flex items-center justify-center gap-1.5 w-full rounded-xl border-2 border-charcoal bg-white py-2 px-3 font-heading text-xs font-bold text-charcoal shadow-[1.5px_1.5px_0px_#29243A] transition-all group-hover:bg-purple group-hover:text-white">
                                    <span>Launch Free Resource</span>
                                    <svg
                                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        aria-hidden="true"
                                    >
                                        <line x1="7" y1="17" x2="17" y2="7" />
                                        <polyline points="7 7 17 7 17 17" />
                                    </svg>
                                </div>
                            </div>
                        </a>
                    );
                })}
            </div>

            {/* Reassurance Banner */}
            <div className="mt-4 flex items-center gap-2 rounded-2xl border border-charcoal/20 bg-cream/70 p-3.5 sm:px-4 text-xs font-sans text-muted">
                <svg
                    className="h-4 w-4 text-purple shrink-0"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                >
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <polyline points="9 12 11 14 15 10" />
                </svg>
                <span>
                    <strong className="text-charcoal font-semibold">100% Free & Open Access:</strong>{' '}
                    Pathly independently curates these educational resources. We do not accept paid
                    promotions or hide beginner learning pathways behind paywalls.
                </span>
            </div>
        </section>
    );
}

