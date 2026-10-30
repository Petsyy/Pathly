import { Link } from '@inertiajs/react';
import { CareerComparisonProfile } from '../types';
import { CAREER_PATHS } from '@/Features/Careers/data/careers';

interface CompareHeroCardProps {
    profile: CareerComparisonProfile;
    label: string; // "Option A" or "Option B"
}

export default function CompareHeroCard({ profile, label }: CompareHeroCardProps) {
    const careerPath = CAREER_PATHS.find((c) => c.id === profile.id);
    const icon = careerPath?.icon;

    const colorClasses = {
        lavender: 'bg-lavender',
        peach: 'bg-peach',
        mint: 'bg-mint',
        butter: 'bg-butter',
    }[profile.color];

    return (
        <div
            className={`group flex flex-col justify-between rounded-3xl border-2 border-charcoal ${colorClasses} p-6 sm:p-7 shadow-[4px_4px_0px_#29243A] relative overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[6px_6px_0px_#29243A]`}
        >
            {/* Sparkle decorative element */}
            <span className="absolute top-3 right-4 text-purple text-lg select-none transition-transform duration-300 group-hover:rotate-45 group-hover:scale-125">
                ✦
            </span>

            <div>
                {/* Top Label & Persona */}
                <div className="flex items-center gap-2 mb-3">
                    <span className="rounded-full border border-charcoal bg-white/80 px-2.5 py-0.5 font-heading text-[11px] font-bold uppercase tracking-wider text-charcoal">
                        {label}
                    </span>
                    <span className="font-heading text-xs font-bold tracking-wider uppercase text-charcoal/80">
                        {profile.persona}
                    </span>
                </div>

                {/* Squircle Icon & Title */}
                <div className="flex items-start gap-4">
                    <div className="flex h-14 w-14 shrink-0 -rotate-2 items-center justify-center rounded-2xl border-2 border-charcoal bg-white text-charcoal shadow-[2px_2px_0px_#29243A] transition-transform duration-300 group-hover:rotate-0 group-hover:scale-110">
                        {icon}
                    </div>
                    <div>
                        <h3 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-charcoal leading-tight">
                            {profile.title}
                        </h3>
                        <p className="mt-1 font-sans text-xs sm:text-sm text-charcoal/90 leading-relaxed">
                            {profile.oneLiner}
                        </p>
                    </div>
                </div>
            </div>

            {/* Quick Peek link */}
            <div className="mt-5 pt-4 border-t-2 border-dashed border-charcoal/20 flex items-center justify-between">
                <span className="font-heading text-xs font-bold text-charcoal/70">
                    Want the full field guide?
                </span>
                <Link
                    href={`/careers/${profile.slug}`}
                    className="inline-flex items-center gap-1 rounded-full border-2 border-charcoal bg-white px-3.5 py-1.5 font-heading text-xs font-bold text-charcoal shadow-[2px_2px_0px_#29243A] transition-all duration-200 group-hover:bg-purple group-hover:text-white hover:-translate-y-[1px] hover:shadow-[3px_3px_0px_#29243A]"
                >
                    <span>Peek Inside</span>
                    <span className="text-purple group-hover:text-white transition-colors">↗</span>
                </Link>
            </div>
        </div>
    );
}

