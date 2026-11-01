import { CareerComparisonProfile } from '../types';

interface CompareMatrixProps {
    profile1: CareerComparisonProfile;
    profile2: CareerComparisonProfile;
}

export default function CompareMatrix({ profile1, profile2 }: CompareMatrixProps) {
    return (
        <div className="flex flex-col gap-6">
            {/* 1. Daily Work & Focus */}
            <ComparisonSection
                title="What You'd Do Day-to-Day"
                badgeText="Work Activities"
                description="Where your energy and problem-solving goes during an average work day."
            >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <AttributeBlock profile={profile1}>
                        <p className="font-sans text-sm sm:text-base text-charcoal font-medium leading-relaxed">
                            {profile1.dailyFocus}
                        </p>
                    </AttributeBlock>

                    <AttributeBlock profile={profile2}>
                        <p className="font-sans text-sm sm:text-base text-charcoal font-medium leading-relaxed">
                            {profile2.dailyFocus}
                        </p>
                    </AttributeBlock>
                </div>
            </ComparisonSection>

            {/* 2. Coding & Learning Curve (Consolidated from Coding + Difficulty) */}
            <ComparisonSection
                title="Coding & Learning Curve"
                badgeText="Code & Difficulty"
                description="How much code you write daily and how steep the beginner barrier feels."
            >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <AttributeBlock profile={profile1}>
                        <div className="flex flex-wrap items-center gap-2 mb-3">
                            <span
                                className={`rounded-full border border-charcoal px-3 py-1 font-heading text-xs font-bold shadow-[1px_1px_0px_#29243A] ${
                                    profile1.codingIntensity.level === 'Heavy'
                                        ? 'bg-purple text-white'
                                        : profile1.codingIntensity.level === 'Moderate'
                                          ? 'bg-butter text-charcoal'
                                          : profile1.codingIntensity.level === 'Scripting'
                                            ? 'bg-mint text-charcoal'
                                            : 'bg-peach text-charcoal'
                                }`}
                            >
                                {profile1.codingIntensity.level} Coding
                            </span>

                            <span
                                className={`rounded-full border border-charcoal px-3 py-1 font-heading text-xs font-bold shadow-[1px_1px_0px_#29243A] ${
                                    profile1.entryDifficulty.level === 'Gentle'
                                        ? 'bg-mint text-charcoal'
                                        : profile1.entryDifficulty.level === 'Moderate'
                                          ? 'bg-butter text-charcoal'
                                          : 'bg-peach text-charcoal'
                                }`}
                            >
                                {profile1.entryDifficulty.level} Curve
                            </span>
                        </div>

                        <div className="space-y-2 text-xs sm:text-sm text-charcoal/90 leading-relaxed font-sans">
                            <p>
                                <strong className="font-bold text-charcoal">Daily coding: </strong>
                                {profile1.codingIntensity.detail}
                            </p>
                            <p>
                                <strong className="font-bold text-charcoal">Getting started: </strong>
                                {profile1.entryDifficulty.detail}
                            </p>
                        </div>
                    </AttributeBlock>

                    <AttributeBlock profile={profile2}>
                        <div className="flex flex-wrap items-center gap-2 mb-3">
                            <span
                                className={`rounded-full border border-charcoal px-3 py-1 font-heading text-xs font-bold shadow-[1px_1px_0px_#29243A] ${
                                    profile2.codingIntensity.level === 'Heavy'
                                        ? 'bg-purple text-white'
                                        : profile2.codingIntensity.level === 'Moderate'
                                          ? 'bg-butter text-charcoal'
                                          : profile2.codingIntensity.level === 'Scripting'
                                            ? 'bg-mint text-charcoal'
                                            : 'bg-peach text-charcoal'
                                }`}
                            >
                                {profile2.codingIntensity.level} Coding
                            </span>

                            <span
                                className={`rounded-full border border-charcoal px-3 py-1 font-heading text-xs font-bold shadow-[1px_1px_0px_#29243A] ${
                                    profile2.entryDifficulty.level === 'Gentle'
                                        ? 'bg-mint text-charcoal'
                                        : profile2.entryDifficulty.level === 'Moderate'
                                          ? 'bg-butter text-charcoal'
                                          : 'bg-peach text-charcoal'
                                }`}
                            >
                                {profile2.entryDifficulty.level} Curve
                            </span>
                        </div>

                        <div className="space-y-2 text-xs sm:text-sm text-charcoal/90 leading-relaxed font-sans">
                            <p>
                                <strong className="font-bold text-charcoal">Daily coding: </strong>
                                {profile2.codingIntensity.detail}
                            </p>
                            <p>
                                <strong className="font-bold text-charcoal">Getting started: </strong>
                                {profile2.entryDifficulty.detail}
                            </p>
                        </div>
                    </AttributeBlock>
                </div>
            </ComparisonSection>

            {/* 3. Personality Fit */}
            <ComparisonSection
                title="You'll Love This Path If..."
                badgeText="Personality Fit"
                description="Key student preferences and habits that thrive in this career."
            >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <AttributeBlock profile={profile1}>
                        <ul className="space-y-2.5">
                            {profile1.bestForYouIf.map((trait, idx) => (
                                <li key={idx} className="flex items-start gap-2.5 font-sans text-xs sm:text-sm text-charcoal leading-relaxed">
                                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-charcoal bg-mint text-xs font-bold shadow-[1px_1px_0px_#29243A]">
                                        ✓
                                    </span>
                                    <span>{trait}</span>
                                </li>
                            ))}
                        </ul>
                    </AttributeBlock>

                    <AttributeBlock profile={profile2}>
                        <ul className="space-y-2.5">
                            {profile2.bestForYouIf.map((trait, idx) => (
                                <li key={idx} className="flex items-start gap-2.5 font-sans text-xs sm:text-sm text-charcoal leading-relaxed">
                                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-charcoal bg-mint text-xs font-bold shadow-[1px_1px_0px_#29243A]">
                                        ✓
                                    </span>
                                    <span>{trait}</span>
                                </li>
                            ))}
                        </ul>
                    </AttributeBlock>
                </div>
            </ComparisonSection>

            {/* 4. Core Tools & Starter Project (Consolidated Hands-On Practice) */}
            <ComparisonSection
                title="Starter Tools & First Project"
                badgeText="Hands-On Practice"
                description="The primary software you'll meet and a realistic project you can build."
            >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <AttributeBlock profile={profile1}>
                        <div>
                            <span className="font-heading text-[11px] font-bold uppercase tracking-wider text-muted block mb-2">
                                Starter Tools:
                            </span>
                            <div className="flex flex-wrap gap-1.5 mb-3.5">
                                {profile1.primaryTools.map((tool) => (
                                    <span
                                        key={tool}
                                        className="rounded-lg border border-charcoal bg-white px-2.5 py-0.5 font-heading text-xs font-bold text-charcoal shadow-[1px_1px_0px_#29243A]"
                                    >
                                        {tool}
                                    </span>
                                ))}
                            </div>

                            <div className="rounded-xl border-2 border-dashed border-charcoal/30 bg-butter/30 p-3.5">
                                <div className="flex items-center gap-1.5 mb-1">
                                    <span className="text-purple font-bold text-xs">✦</span>
                                    <span className="font-heading text-[10px] font-bold uppercase tracking-wider text-charcoal/70">
                                        Starter Project
                                    </span>
                                </div>
                                <h4 className="font-heading text-sm font-bold text-charcoal">
                                    {profile1.starterProject.title}
                                </h4>
                                <p className="mt-1 font-sans text-xs text-charcoal/85 leading-relaxed">
                                    {profile1.starterProject.description}
                                </p>
                            </div>
                        </div>
                    </AttributeBlock>

                    <AttributeBlock profile={profile2}>
                        <div>
                            <span className="font-heading text-[11px] font-bold uppercase tracking-wider text-muted block mb-2">
                                Starter Tools:
                            </span>
                            <div className="flex flex-wrap gap-1.5 mb-3.5">
                                {profile2.primaryTools.map((tool) => (
                                    <span
                                        key={tool}
                                        className="rounded-lg border border-charcoal bg-white px-2.5 py-0.5 font-heading text-xs font-bold text-charcoal shadow-[1px_1px_0px_#29243A]"
                                    >
                                        {tool}
                                    </span>
                                ))}
                            </div>

                            <div className="rounded-xl border-2 border-dashed border-charcoal/30 bg-butter/30 p-3.5">
                                <div className="flex items-center gap-1.5 mb-1">
                                    <span className="text-purple font-bold text-xs">✦</span>
                                    <span className="font-heading text-[10px] font-bold uppercase tracking-wider text-charcoal/70">
                                        Starter Project
                                    </span>
                                </div>
                                <h4 className="font-heading text-sm font-bold text-charcoal">
                                    {profile2.starterProject.title}
                                </h4>
                                <p className="mt-1 font-sans text-xs text-charcoal/85 leading-relaxed">
                                    {profile2.starterProject.description}
                                </p>
                            </div>
                        </div>
                    </AttributeBlock>
                </div>
            </ComparisonSection>
        </div>
    );
}

function ComparisonSection({
    title,
    badgeText,
    description,
    children,
}: {
    title: string;
    badgeText: string;
    description: string;
    children: React.ReactNode;
}) {
    return (
        <div className="rounded-3xl border-2 border-charcoal bg-white p-5 sm:p-6 shadow-[3px_3px_0px_#29243A] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_#29243A]">
            <div className="mb-4 pb-3 border-b-2 border-dashed border-charcoal/15 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                <div>
                    <h3 className="font-heading text-lg sm:text-xl font-bold tracking-tight text-charcoal">
                        {title}
                    </h3>
                    <p className="font-sans text-xs sm:text-sm text-muted">
                        {description}
                    </p>
                </div>
                <span className="self-start sm:self-center rounded-full border border-charcoal bg-cream px-2.5 py-0.5 font-heading text-[11px] font-bold uppercase tracking-wider text-charcoal shadow-[1px_1px_0px_#29243A]">
                    {badgeText}
                </span>
            </div>
            {children}
        </div>
    );
}

function AttributeBlock({
    profile,
    children,
}: {
    profile: CareerComparisonProfile;
    children: React.ReactNode;
}) {
    return (
        <div className="rounded-2xl border-2 border-charcoal/20 bg-cream/30 p-4 sm:p-5 flex flex-col justify-center transition-all duration-200 hover:border-charcoal/40 hover:bg-cream/60">
            <span className="font-heading text-xs font-bold uppercase tracking-wider text-muted mb-2 md:hidden">
                {profile.title}
            </span>
            {children}
        </div>
    );
}
