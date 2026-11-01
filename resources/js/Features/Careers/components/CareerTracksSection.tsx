import { useState } from 'react';
import { CareerTrack } from '../types';

interface CareerTracksSectionProps {
    tracks: CareerTrack[];
    entryRoles?: string[];
    careerTitle: string;
}

const TRACK_BG_COLORS: Record<string, string> = {
    lavender: 'bg-[#F4EEFD]',
    mint: 'bg-[#EBFBF3]',
    butter: 'bg-[#FFFDE8]',
    peach: 'bg-[#FFF2EB]',
};

const TRACK_BADGE_COLORS: Record<string, string> = {
    lavender: 'bg-lavender text-charcoal',
    mint: 'bg-mint text-charcoal',
    butter: 'bg-butter text-charcoal',
    peach: 'bg-peach text-charcoal',
};

export default function CareerTracksSection({
    tracks,
    entryRoles = [],
    careerTitle,
}: CareerTracksSectionProps) {
    const [selectedTrackIndex, setSelectedTrackIndex] = useState(0);
    const selectedTrack = tracks[selectedTrackIndex] || tracks[0];

    return (
        <section className="mt-8 sm:mt-12">
            {/* Header */}
            <div className="mb-6">
                <div className="inline-flex items-center gap-1.5 rounded-full border border-charcoal bg-butter px-3 py-1 font-heading text-xs font-bold uppercase tracking-wider text-charcoal shadow-[1px_1px_0px_#29243A]">
                    <span className="text-purple">✦</span>
                    <span>Specializations & Roles</span>
                </div>

                <h2 className="mt-2 font-heading text-2xl sm:text-3xl font-bold tracking-tight text-charcoal">
                    Which direction fits you best?
                </h2>
                <p className="mt-1.5 max-w-2xl font-sans text-sm sm:text-base leading-relaxed text-muted">
                    {careerTitle} is an umbrella field. Beginners often pick one specific
                    track to build confidence before branching out. Tap a track below to explore its focus:
                </p>
            </div>

            {/* Responsive Track Grid (2-col or 3-col based on track count) */}
            <div className={`grid grid-cols-1 gap-5 ${tracks.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'}`}>
                {tracks.map((track, idx) => {
                    const isSelected = selectedTrackIndex === idx;
                    const bgClass = TRACK_BG_COLORS[track.color] || 'bg-white';
                    const badgeClass = TRACK_BADGE_COLORS[track.color] || 'bg-lavender';

                    return (
                        <button
                            key={track.title}
                            type="button"
                            onClick={() => setSelectedTrackIndex(idx)}
                            className={`group relative text-left rounded-[1.75rem] border-2 border-charcoal p-5 sm:p-6 transition-all cursor-pointer flex flex-col justify-between ${bgClass} ${
                                isSelected
                                    ? 'shadow-[5px_5px_0px_#29243A] -translate-y-1 ring-2 ring-purple/50'
                                    : 'shadow-[2.5px_2.5px_0px_#29243A] hover:-translate-y-0.5 hover:shadow-[3.5px_3.5px_0px_#29243A] opacity-90 hover:opacity-100'
                            }`}
                        >
                            {/* Selected Indicator Pill */}
                            {isSelected && (
                                <span className="absolute -top-3 right-4 rounded-full border-2 border-charcoal bg-white px-2.5 py-0.5 font-heading text-[11px] font-bold text-purple shadow-[1.5px_1.5px_0px_#29243A]">
                                    ✦ Active View
                                </span>
                            )}

                            <div>
                                {/* Sub-Role Badge */}
                                <span
                                    className={`inline-block rounded-full border border-charcoal px-2.5 py-0.5 font-heading text-[11px] font-bold uppercase tracking-wider mb-2.5 shadow-[1px_1px_0px_#29243A] ${badgeClass}`}
                                >
                                    {track.badge}
                                </span>

                                <h3 className="font-heading text-xl font-bold text-charcoal leading-snug">
                                    {track.title}
                                </h3>

                                <p className="mt-2 font-sans text-xs sm:text-sm font-semibold text-charcoal/80 leading-relaxed">
                                    "{track.tagline}"
                                </p>

                                <p className="mt-3 font-sans text-xs sm:text-sm text-charcoal/75 leading-relaxed">
                                    {track.focus}
                                </p>
                            </div>

                            {/* Tech Stack Chips */}
                            <div className="mt-5 border-t border-charcoal/10 pt-3.5">
                                <span className="font-heading text-[11px] font-bold uppercase tracking-wider text-muted block mb-1.5">
                                    Starter Tech Stack:
                                </span>
                                <div className="flex flex-wrap gap-1.5">
                                    {track.sampleStack.map((tech) => (
                                        <span
                                            key={tech}
                                            className="rounded-lg border border-charcoal bg-white px-2 py-0.5 font-sans text-xs font-bold text-charcoal shadow-[1px_1px_0px_#29243A]"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </button>
                    );
                })}
            </div>

            {/* Entry-Level Job Roles Banner (Philippine Market Focus) */}
            {(selectedTrack.internshipRoles || selectedTrack.entryJobRoles || entryRoles.length > 0) && (
                <div className="mt-6 rounded-2xl sm:rounded-3xl border-2 border-charcoal bg-white p-5 sm:p-6 shadow-[3px_3px_0px_#29243A] flex flex-col gap-4">
                    <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-charcoal bg-butter text-charcoal shadow-[1px_1px_0px_#29243A]">
                                    <svg
                                        className="h-3.5 w-3.5"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2.2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        aria-hidden="true"
                                    >
                                        <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                                        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                                    </svg>
                                </span>
                                <h4 className="font-heading text-xs sm:text-sm font-bold uppercase tracking-wider text-charcoal">
                                    Philippine Job Market Search Keywords
                                </h4>
                            </div>

                            <span className="rounded-full border border-charcoal bg-[#F4EEFD] px-2.5 py-0.5 font-heading text-[11px] font-bold text-purple shadow-[1px_1px_0px_#29243A]">
                                Track: {selectedTrack.title}
                            </span>
                        </div>
                        <p className="mt-1.5 font-sans text-xs sm:text-sm text-muted leading-relaxed">
                            Search for these exact titles on <strong>JobStreet Philippines</strong>, <strong>Indeed PH</strong>, and <strong>LinkedIn</strong> when applying for OJT or your first tech role:
                        </p>
                    </div>

                    {/* Group 1: Student Internships & OJT */}
                    {(selectedTrack.internshipRoles && selectedTrack.internshipRoles.length > 0) && (
                        <div className="pt-3 border-t border-charcoal/10">
                            <div className="flex items-center gap-1.5 mb-2.5">
                                <span className="text-xs font-bold font-heading uppercase tracking-wider text-charcoal">
                                    🎓 Student OJT & Internships
                                </span>
                                <span className="text-[11px] font-sans text-muted">(Practicum / College OJT)</span>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {selectedTrack.internshipRoles.map((role) => (
                                    <span
                                        key={role}
                                        className="inline-flex items-center gap-1.5 rounded-full border border-charcoal bg-cream px-3 py-1 font-sans text-xs sm:text-sm font-bold text-charcoal shadow-[1px_1px_0px_#29243A] transition-all hover:-translate-y-0.5 hover:bg-butter"
                                    >
                                        <span className="text-purple">✦</span>
                                        <span>{role}</span>
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Group 2: Fresh Grad & Entry-Level Positions */}
                    {((selectedTrack.entryJobRoles && selectedTrack.entryJobRoles.length > 0) || entryRoles.length > 0) && (
                        <div className="pt-3 border-t border-charcoal/10">
                            <div className="flex items-center gap-1.5 mb-2.5">
                                <span className="text-xs font-bold font-heading uppercase tracking-wider text-charcoal">
                                    💼 Fresh Grad & Entry-Level Roles
                                </span>
                                <span className="text-[11px] font-sans text-muted">(First Full-Time Job)</span>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {(selectedTrack.entryJobRoles || entryRoles).map((role) => (
                                    <span
                                        key={role}
                                        className="inline-flex items-center gap-1.5 rounded-full border border-charcoal bg-white px-3 py-1 font-sans text-xs sm:text-sm font-bold text-charcoal shadow-[1px_1px_0px_#29243A] transition-all hover:-translate-y-0.5 hover:bg-mint"
                                    >
                                        <span className="text-purple">✦</span>
                                        <span>{role}</span>
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            )}
        </section>
    );
}

