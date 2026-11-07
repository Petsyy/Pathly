import { useState } from 'react';
import { CareerTrack } from '../types';
import { useAudio } from '@/Features/Audio/context/AudioContext';

interface CareerTracksSectionProps {
    tracks: CareerTrack[];
    entryRoles?: string[];
    careerTitle: string;
}

const TRACK_ACCENTS: Record<string, { bg: string; badge: string }> = {
    lavender: {
        bg: 'bg-[#F4EEFD]',
        badge: 'bg-lavender text-charcoal',
    },
    mint: {
        bg: 'bg-[#EBFBF3]',
        badge: 'bg-mint text-charcoal',
    },
    butter: {
        bg: 'bg-[#FFFDE8]',
        badge: 'bg-butter text-charcoal',
    },
    peach: {
        bg: 'bg-[#FFF2EB]',
        badge: 'bg-peach text-charcoal',
    },
};

export default function CareerTracksSection({
    tracks,
    entryRoles = [],
    careerTitle,
}: CareerTracksSectionProps) {
    const { playClick } = useAudio();
    const [selectedTrackIndex, setSelectedTrackIndex] = useState(0);
    const selectedTrack = tracks[selectedTrackIndex] || tracks[0];

    const style = TRACK_ACCENTS[selectedTrack.color] || TRACK_ACCENTS.lavender;
    const displayRoles =
        selectedTrack.roles && selectedTrack.roles.length > 0
            ? selectedTrack.roles
            : entryRoles;

    return (
        <section className="mt-8 sm:mt-12">
            {/* Section Header */}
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
                    track to build confidence before branching out. Select a track below to explore its focus, tech stack, and entry-level job titles:
                </p>
            </div>

            {/* Interactive Track Selector Tabs */}
            <div
                className={`grid grid-cols-1 gap-3 sm:gap-4 ${
                    tracks.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-3'
                }`}
            >
                {tracks.map((track, idx) => {
                    const isSelected = selectedTrackIndex === idx;

                    return (
                        <button
                            key={track.title}
                            type="button"
                            onClick={() => {
                                playClick();
                                setSelectedTrackIndex(idx);
                            }}
                            className={`group relative flex items-center justify-between rounded-2xl border-2 border-charcoal p-3.5 sm:p-4 text-left transition-all cursor-pointer ${
                                isSelected
                                    ? 'bg-purple text-white shadow-[4px_4px_0px_#29243A] -translate-y-0.5'
                                    : 'bg-white text-charcoal shadow-[2.5px_2.5px_0px_#29243A] hover:-translate-y-0.5 hover:bg-cream hover:shadow-[3.5px_3.5px_0px_#29243A]'
                            }`}
                        >
                            <div className="min-w-0 pr-2">
                                <span
                                    className={`block font-heading text-[10px] sm:text-[11px] font-bold uppercase tracking-wider ${
                                        isSelected ? 'text-butter' : 'text-purple'
                                    }`}
                                >
                                    {track.badge}
                                </span>
                                <h3
                                    className={`font-heading text-base sm:text-lg font-bold leading-snug truncate ${
                                        isSelected ? 'text-white' : 'text-charcoal'
                                    }`}
                                >
                                    {track.title}
                                </h3>
                            </div>

                            <span
                                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-xl border-2 border-charcoal transition-transform ${
                                    isSelected
                                        ? 'bg-white text-purple shadow-[1px_1px_0px_#29243A]'
                                        : 'bg-cream text-charcoal group-hover:scale-105 shadow-[1px_1px_0px_#29243A]'
                                }`}
                            >
                                <span className="text-xs font-bold leading-none select-none">✦</span>
                            </span>
                        </button>
                    );
                })}
            </div>

            {/* Unified Track Spotlight Showcase */}
            <div
                className={`mt-5 sm:mt-6 rounded-[2rem] border-2 border-charcoal ${style.bg} p-6 sm:p-8 shadow-[5px_5px_0px_#29243A] transition-all duration-300`}
            >
                {/* Spotlight Top Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-charcoal/15">
                    <div className="flex flex-wrap items-center gap-2.5">
                        <span
                            className={`rounded-full border border-charcoal px-3 py-1 font-heading text-xs font-bold uppercase tracking-wider shadow-[1px_1px_0px_#29243A] ${style.badge}`}
                        >
                            {selectedTrack.badge}
                        </span>
                        <span className="font-heading text-xs font-bold uppercase tracking-wider text-muted">
                            Track Spotlight
                        </span>
                    </div>

                    <span className="rounded-full border border-charcoal bg-white px-3 py-1 font-heading text-xs font-bold text-charcoal shadow-[1px_1px_0px_#29243A]">
                        Track {selectedTrackIndex + 1} of {tracks.length}
                    </span>
                </div>

                {/* Track Title, Tagline & Focus Prose */}
                <div className="mt-5 space-y-2">
                    <h3 className="font-heading text-2xl sm:text-3xl font-bold text-charcoal leading-tight">
                        {selectedTrack.title}
                    </h3>
                    <p className="font-sans text-sm sm:text-base font-semibold text-charcoal/80 italic">
                        "{selectedTrack.tagline}"
                    </p>
                    <p className="font-sans text-sm sm:text-base text-charcoal/85 leading-relaxed pt-1 max-w-3xl">
                        {selectedTrack.focus}
                    </p>
                </div>

                {/* Unified Companion Box: Starter Tech Stack & Entry-Level Job Titles */}
                <div className="mt-6 rounded-2xl border-2 border-charcoal bg-white p-5 sm:p-6 shadow-[3px_3px_0px_#29243A] space-y-5">
                    {/* Shelf 1: Starter Tech Stack */}
                    <div>
                        <div className="flex items-center gap-2.5 mb-2.5">
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-charcoal bg-lavender text-charcoal shadow-[1px_1px_0px_#29243A]">
                                <svg
                                    className="h-4 w-4"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2.2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                >
                                    <polygon points="12 2 2 7 12 12 22 7 12 2" />
                                    <polyline points="2 17 12 22 22 17" />
                                    <polyline points="2 12 12 17 22 12" />
                                </svg>
                            </span>
                            <div>
                                <h4 className="font-heading text-xs sm:text-sm font-bold uppercase tracking-wider text-charcoal leading-tight">
                                    Starter Tech Stack
                                </h4>
                                <span className="font-sans text-[11px] text-muted">
                                    Foundational tools and languages you will learn and build with
                                </span>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-1.5 sm:gap-2 pt-1">
                            {selectedTrack.sampleStack.map((tech) => (
                                <span
                                    key={tech}
                                    className="rounded-lg border border-charcoal bg-cream px-3 py-1 font-sans text-xs font-bold text-charcoal shadow-[1px_1px_0px_#29243A]"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Divider Line */}
                    <div className="border-t border-charcoal/10" />

                    {/* Shelf 2: Entry-Level Job Titles */}
                    <div>
                        <div className="flex items-center gap-2.5 mb-2.5">
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-charcoal bg-butter text-charcoal shadow-[1px_1px_0px_#29243A]">
                                <svg
                                    className="h-4 w-4"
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
                            <div>
                                <h4 className="font-heading text-xs sm:text-sm font-bold uppercase tracking-wider text-charcoal leading-tight">
                                    Entry-Level Job Titles
                                </h4>
                                <span className="font-sans text-[11px] text-muted">
                                    Career roles to look for specifically in {selectedTrack.title}
                                </span>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-1.5 sm:gap-2 pt-1">
                            {displayRoles.map((role) => (
                                <span
                                    key={role}
                                    className="inline-flex items-center gap-1.5 rounded-full border border-charcoal bg-cream px-3 py-1 font-sans text-xs sm:text-sm font-bold text-charcoal shadow-[1px_1px_0px_#29243A] transition-all hover:bg-butter hover:-translate-y-0.5"
                                >
                                    <span className="text-purple text-[10px]">✦</span>
                                    <span>{role}</span>
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
