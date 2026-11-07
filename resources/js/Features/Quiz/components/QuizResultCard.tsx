import { CareerPath } from '@/Features/Careers/types';
import { CareerScore } from '../types';
import { getCareerResultDetail } from '../data/careerResults';
import { CAREER_COLOR_CLASSES } from '@/Features/Careers/data/careers';
import { Link } from '@inertiajs/react';

interface QuizResultCardProps {
    career: CareerPath;
    score: CareerScore;
    rankIndex: number; // 0 = TOP MATCH, 1 = RUNNER-UP, 2 = ALSO WORTH A LOOK
}

const RANK_LABELS = ['TOP MATCH', 'RUNNER-UP', 'ALSO WORTH A LOOK'];
const TILT_ROTATIONS = ['-rotate-3 sm:-rotate-6', 'rotate-3 sm:rotate-6', '-rotate-2 sm:-rotate-4'];

export default function QuizResultCard({
    career,
    score,
    rankIndex,
}: QuizResultCardProps) {
    const detail = getCareerResultDetail(career.id);
    const colorBg = CAREER_COLOR_CLASSES[career.color] || 'bg-lavender';
    const rankLabel = RANK_LABELS[rankIndex] || `MATCH #${rankIndex + 1}`;
    const isTopMatch = rankIndex === 0;
    const tiltClass = TILT_ROTATIONS[rankIndex % TILT_ROTATIONS.length];

    return (
        <div className="group relative rounded-[2rem] sm:rounded-[2.25rem] border-2 border-charcoal bg-white p-6 sm:p-8 shadow-[4px_4px_0px_#29243A] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[6px_6px_0px_#29243A]">
            {/* Top-Left Sparkle on the First Card */}
            {isTopMatch && (
                <span
                    className="absolute -top-3.5 -left-3 text-2xl sm:text-3xl text-purple select-none pointer-events-none animate-sparkle"
                    aria-hidden="true"
                >
                    ✦
                </span>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                {/* Left Column: Icon + Career Info + Score Progress Bar */}
                <div className="lg:col-span-7 flex flex-col justify-between h-full">
                    <div>
                        <div className="flex items-start gap-4 sm:gap-5">
                            {/* Tilted Squircle Icon */}
                            <div
                                className={`flex h-16 w-16 sm:h-20 sm:w-20 shrink-0 items-center justify-center rounded-[1.25rem] sm:rounded-2xl border-2 border-charcoal text-charcoal shadow-[1.5px_1.5px_0px_#29243A] transition-transform duration-300 group-hover:rotate-0 group-hover:scale-110 ${tiltClass} ${colorBg}`}
                            >
                                {career.icon}
                            </div>

                            {/* Title & Pretitle */}
                            <div className="flex-1 min-w-0">
                                <span className="font-heading text-xs font-bold uppercase tracking-wider text-purple">
                                    {rankLabel}
                                </span>
                                <h3 className="mt-0.5 font-heading text-2xl sm:text-3xl font-bold tracking-tight text-charcoal leading-snug">
                                    {career.title}
                                </h3>
                                <p className="mt-1 font-sans text-xs sm:text-sm font-semibold text-purple leading-snug">
                                    ↳ {detail.whyMatch}
                                </p>
                            </div>
                        </div>

                        {/* Description */}
                        <p className="mt-4 font-sans text-xs sm:text-sm leading-relaxed text-muted max-w-xl">
                            {detail.description}
                        </p>

                        {/* Example Entry Roles */}
                        {detail.roles && detail.roles.length > 0 && (
                            <div className="mt-3.5 flex flex-wrap items-center gap-1.5 sm:gap-2">
                                <span className="font-heading text-[11px] font-bold uppercase tracking-wider text-muted">
                                    Entry Roles:
                                </span>
                                {detail.roles.map((role) => (
                                    <span
                                        key={role}
                                        className="inline-flex items-center rounded-lg border border-charcoal bg-cream px-2.5 py-0.5 font-sans text-xs font-bold text-charcoal shadow-[1px_1px_0px_#29243A]"
                                    >
                                        {role}
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Match Score Progress Bar */}
                    <div className="mt-5 w-full">
                        <div className="mb-1.5 flex items-center justify-between text-xs font-bold">
                            <span className="font-heading text-[11px] font-bold uppercase tracking-wider text-muted">
                                Match Score
                            </span>
                            <span className="font-heading text-xs font-bold text-purple">
                                {score.percentage}%
                            </span>
                        </div>
                        <div
                            className="h-2.5 sm:h-3 w-full rounded-full border-2 border-charcoal bg-white p-[1.5px] shadow-[1px_1px_0px_#29243A] overflow-hidden"
                            role="progressbar"
                            aria-valuenow={score.percentage}
                            aria-valuemin={0}
                            aria-valuemax={100}
                            aria-label={`${career.title} match score: ${score.percentage}%`}
                        >
                            <div
                                className="h-full rounded-full bg-purple transition-all duration-700 ease-out"
                                style={{ width: `${Math.max(score.percentage, 10)}%` }}
                            />
                        </div>
                    </div>
                </div>

                {/* Right Column: Skills + Starter Project + CTA Button */}
                <div className="lg:col-span-5 flex flex-col justify-between h-full lg:pl-4">
                    <div>
                        {/* Skills to explore */}
                        <div>
                            <h4 className="font-heading text-xs sm:text-sm font-bold text-charcoal mb-2">
                                Skills to explore
                            </h4>
                            <div className="flex flex-wrap gap-2">
                                {detail.skills.map((skill) => (
                                    <span
                                        key={skill}
                                        className={`inline-flex items-center rounded-full border-2 border-charcoal ${colorBg} px-3 py-1 font-heading text-xs font-bold text-charcoal shadow-[1px_1px_0px_#29243A]`}
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Try this project */}
                        <div className="mt-4 rounded-2xl border-2 border-dashed border-charcoal/60 bg-transparent p-3 sm:p-3.5">
                            <h5 className="font-heading text-xs font-bold text-charcoal">
                                Try this project
                            </h5>
                            <p className="mt-0.5 font-sans text-xs text-muted leading-relaxed">
                                {detail.starterProject}
                            </p>
                        </div>
                    </div>

                    {/* Explore Career Button */}
                    <div className="mt-5">
                        <Link
                            href={route('careers.show', career.slug)}
                            className="inline-flex items-center justify-center gap-1.5 rounded-full border-2 border-charcoal bg-purple px-6 py-2.5 font-sans text-sm font-bold text-white shadow-[3px_3px_0px_#29243A] transition-all hover:-translate-x-[1px] hover:-translate-y-[1px] hover:shadow-[4px_4px_0px_#29243A] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none"
                        >
                            <span>Explore Career</span>
                            <span className="text-base leading-none">↗</span>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

