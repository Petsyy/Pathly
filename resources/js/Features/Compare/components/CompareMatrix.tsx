import { CareerComparisonProfile } from '../types';

interface CompareMatrixProps {
    profile1: CareerComparisonProfile;
    profile2: CareerComparisonProfile;
}

export default function CompareMatrix({ profile1, profile2 }: CompareMatrixProps) {
    return (
        <div className="flex flex-col gap-6">
            {/* 1. Coding Intensity */}
            <ComparisonSection
                title="Coding Intensity"
                badgeText="Daily Programming"
                description="How much time you actually spend writing and reading lines of code."
            >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <AttributeBlock profile={profile1}>
                        <div className="flex items-center gap-2 mb-2">
                            <span
                                className={`rounded-full border border-charcoal px-3 py-1 font-heading text-xs font-bold ${
                                    profile1.codingIntensity.level === 'Heavy'
                                        ? 'bg-purple text-white'
                                        : profile1.codingIntensity.level === 'Moderate'
                                          ? 'bg-butter text-charcoal'
                                          : profile1.codingIntensity.level === 'Scripting'
                                            ? 'bg-mint text-charcoal'
                                            : 'bg-peach text-charcoal'
                                }`}
                            >
                                {profile1.codingIntensity.level}
                            </span>
                        </div>
                        <p className="font-sans text-sm text-charcoal leading-relaxed">
                            {profile1.codingIntensity.detail}
                        </p>
                    </AttributeBlock>

                    <AttributeBlock profile={profile2}>
                        <div className="flex items-center gap-2 mb-2">
                            <span
                                className={`rounded-full border border-charcoal px-3 py-1 font-heading text-xs font-bold ${
                                    profile2.codingIntensity.level === 'Heavy'
                                        ? 'bg-purple text-white'
                                        : profile2.codingIntensity.level === 'Moderate'
                                          ? 'bg-butter text-charcoal'
                                          : profile2.codingIntensity.level === 'Scripting'
                                            ? 'bg-mint text-charcoal'
                                            : 'bg-peach text-charcoal'
                                }`}
                            >
                                {profile2.codingIntensity.level}
                            </span>
                        </div>
                        <p className="font-sans text-sm text-charcoal leading-relaxed">
                            {profile2.codingIntensity.detail}
                        </p>
                    </AttributeBlock>
                </div>
            </ComparisonSection>

            {/* 2. Daily Focus */}
            <ComparisonSection
                title="What You'd Do Day-to-Day"
                badgeText="Work Activities"
                description="Where your energy and problem-solving goes during an average work day."
            >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <AttributeBlock profile={profile1}>
                        <p className="font-sans text-sm text-charcoal font-medium leading-relaxed">
                            {profile1.dailyFocus}
                        </p>
                    </AttributeBlock>

                    <AttributeBlock profile={profile2}>
                        <p className="font-sans text-sm text-charcoal font-medium leading-relaxed">
                            {profile2.dailyFocus}
                        </p>
                    </AttributeBlock>
                </div>
            </ComparisonSection>

            {/* 3. Math & Logic Demand */}
            <ComparisonSection
                title="Math & Logic Style"
                badgeText="Thinking Mode"
                description="The type of intellectual problem solving required."
            >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <AttributeBlock profile={profile1}>
                        <div className="flex items-center gap-2 mb-2">
                            <span
                                className={`rounded-full border border-charcoal px-3 py-1 font-heading text-xs font-bold ${
                                    profile1.mathLogic.level === 'High'
                                        ? 'bg-lavender text-charcoal'
                                        : profile1.mathLogic.level === 'Moderate'
                                          ? 'bg-butter text-charcoal'
                                          : 'bg-mint text-charcoal'
                                }`}
                            >
                                {profile1.mathLogic.level} Logic Demand
                            </span>
                        </div>
                        <p className="font-sans text-sm text-charcoal leading-relaxed">
                            {profile1.mathLogic.detail}
                        </p>
                    </AttributeBlock>

                    <AttributeBlock profile={profile2}>
                        <div className="flex items-center gap-2 mb-2">
                            <span
                                className={`rounded-full border border-charcoal px-3 py-1 font-heading text-xs font-bold ${
                                    profile2.mathLogic.level === 'High'
                                        ? 'bg-lavender text-charcoal'
                                        : profile2.mathLogic.level === 'Moderate'
                                          ? 'bg-butter text-charcoal'
                                          : 'bg-mint text-charcoal'
                                }`}
                            >
                                {profile2.mathLogic.level} Logic Demand
                            </span>
                        </div>
                        <p className="font-sans text-sm text-charcoal leading-relaxed">
                            {profile2.mathLogic.detail}
                        </p>
                    </AttributeBlock>
                </div>
            </ComparisonSection>

            {/* 4. Collaboration & Teamwork */}
            <ComparisonSection
                title="Team & Collaboration Style"
                badgeText="People & Communication"
                description="Who you talk to, coordinate with, and collaborate on projects."
            >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <AttributeBlock profile={profile1}>
                        <p className="font-sans text-sm text-charcoal leading-relaxed">
                            {profile1.collaborationStyle}
                        </p>
                    </AttributeBlock>

                    <AttributeBlock profile={profile2}>
                        <p className="font-sans text-sm text-charcoal leading-relaxed">
                            {profile2.collaborationStyle}
                        </p>
                    </AttributeBlock>
                </div>
            </ComparisonSection>

            {/* 5. Core Superpower */}
            <ComparisonSection
                title="Core Superpower"
                badgeText="Value You Bring"
                description="The standout capability you bring to any tech team or product."
            >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <AttributeBlock profile={profile1}>
                        <div className="rounded-xl border-2 border-charcoal bg-cream/70 p-3.5">
                            <p className="font-heading text-sm font-bold text-charcoal">
                                ✦ {profile1.superpower}
                            </p>
                        </div>
                    </AttributeBlock>

                    <AttributeBlock profile={profile2}>
                        <div className="rounded-xl border-2 border-charcoal bg-cream/70 p-3.5">
                            <p className="font-heading text-sm font-bold text-charcoal">
                                ✦ {profile2.superpower}
                            </p>
                        </div>
                    </AttributeBlock>
                </div>
            </ComparisonSection>

            {/* 6. You'll Love This Path If... */}
            <ComparisonSection
                title="You'll Love This Path If..."
                badgeText="Personality Fit"
                description="Key student preferences and traits that thrive in this career."
            >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <AttributeBlock profile={profile1}>
                        <ul className="space-y-2">
                            {profile1.bestForYouIf.map((trait, idx) => (
                                <li key={idx} className="flex items-start gap-2.5 font-sans text-sm text-charcoal">
                                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-charcoal bg-mint text-xs font-bold">
                                        ✓
                                    </span>
                                    <span>{trait}</span>
                                </li>
                            ))}
                        </ul>
                    </AttributeBlock>

                    <AttributeBlock profile={profile2}>
                        <ul className="space-y-2">
                            {profile2.bestForYouIf.map((trait, idx) => (
                                <li key={idx} className="flex items-start gap-2.5 font-sans text-sm text-charcoal">
                                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-charcoal bg-mint text-xs font-bold">
                                        ✓
                                    </span>
                                    <span>{trait}</span>
                                </li>
                            ))}
                        </ul>
                    </AttributeBlock>
                </div>
            </ComparisonSection>

            {/* 7. Core Tools You'll Meet */}
            <ComparisonSection
                title="Core Tools & Technologies"
                badgeText="Tech Stack"
                description="Software, languages, and frameworks commonly used on day one."
            >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <AttributeBlock profile={profile1}>
                        <div className="flex flex-wrap gap-2">
                            {profile1.primaryTools.map((tool) => (
                                <span
                                    key={tool}
                                    className="rounded-full border border-charcoal bg-cream px-3 py-1 font-heading text-xs font-bold text-charcoal shadow-[1px_1px_0px_#29243A]"
                                >
                                    {tool}
                                </span>
                            ))}
                        </div>
                    </AttributeBlock>

                    <AttributeBlock profile={profile2}>
                        <div className="flex flex-wrap gap-2">
                            {profile2.primaryTools.map((tool) => (
                                <span
                                    key={tool}
                                    className="rounded-full border border-charcoal bg-cream px-3 py-1 font-heading text-xs font-bold text-charcoal shadow-[1px_1px_0px_#29243A]"
                                >
                                    {tool}
                                </span>
                            ))}
                        </div>
                    </AttributeBlock>
                </div>
            </ComparisonSection>

            {/* 8. First Beginner Project */}
            <ComparisonSection
                title="First Starter Project"
                badgeText="Hands-On Practice"
                description="A realistic starter project you can build to test your interest."
            >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <AttributeBlock profile={profile1}>
                        <div className="rounded-2xl border-2 border-dashed border-charcoal bg-butter/30 p-4">
                            <h4 className="font-heading text-sm font-bold text-charcoal">
                                {profile1.starterProject.title}
                            </h4>
                            <p className="mt-1 font-sans text-xs text-charcoal/90 leading-relaxed">
                                {profile1.starterProject.description}
                            </p>
                        </div>
                    </AttributeBlock>

                    <AttributeBlock profile={profile2}>
                        <div className="rounded-2xl border-2 border-dashed border-charcoal bg-butter/30 p-4">
                            <h4 className="font-heading text-sm font-bold text-charcoal">
                                {profile2.starterProject.title}
                            </h4>
                            <p className="mt-1 font-sans text-xs text-charcoal/90 leading-relaxed">
                                {profile2.starterProject.description}
                            </p>
                        </div>
                    </AttributeBlock>
                </div>
            </ComparisonSection>

            {/* 9. Entry Barrier for Beginners */}
            <ComparisonSection
                title="Beginner Learning Curve"
                badgeText="Getting Started"
                description="How fast a total beginner can reach their first confidence milestone."
            >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <AttributeBlock profile={profile1}>
                        <div className="flex items-center gap-2 mb-2">
                            <span
                                className={`rounded-full border border-charcoal px-3 py-1 font-heading text-xs font-bold ${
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
                        <p className="font-sans text-sm text-charcoal leading-relaxed">
                            {profile1.entryDifficulty.detail}
                        </p>
                    </AttributeBlock>

                    <AttributeBlock profile={profile2}>
                        <div className="flex items-center gap-2 mb-2">
                            <span
                                className={`rounded-full border border-charcoal px-3 py-1 font-heading text-xs font-bold ${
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
                        <p className="font-sans text-sm text-charcoal leading-relaxed">
                            {profile2.entryDifficulty.detail}
                        </p>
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
                <span className="self-start sm:self-center rounded-full border border-charcoal bg-cream px-2.5 py-0.5 font-heading text-[11px] font-bold uppercase tracking-wider text-charcoal">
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

