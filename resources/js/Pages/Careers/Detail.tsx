import { useEffect } from 'react';
import AppLayout from '@/Layouts/AppLayout';
import { getCareerDetailBySlug, CAREER_DETAILS } from '@/Features/Careers/data/careerDetails';
import CareerHeroBanner from '@/Features/Careers/components/CareerHeroBanner';
import CareerChecklistCard from '@/Features/Careers/components/CareerChecklistCard';
import CareerToolsSection from '@/Features/Careers/components/CareerToolsSection';
import InteractiveChecklistCard from '@/Features/Careers/components/InteractiveChecklistCard';
import CareerTracksSection from '@/Features/Careers/components/CareerTracksSection';
import FreeLearningLaunchpad from '@/Features/Careers/components/FreeLearningLaunchpad';
import { useGamification } from '@/Features/Gamification/context/GamificationContext';
import { Link } from '@inertiajs/react';

interface CareerDetailProps {
    slug: string;
}

export default function CareerDetail({ slug }: CareerDetailProps) {
    const career = getCareerDetailBySlug(slug) || CAREER_DETAILS['software-development'];
    const { awardCareerExploration } = useGamification();

    // Award +20 XP exploration reward on first visit
    useEffect(() => {
        awardCareerExploration(career.id);
    }, [career.id, awardCareerExploration]);

    return (
        <AppLayout title={`${career.title} - Career Guide`}>
            <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
                {/* Top Link: ← All careers */}
                <div className="mb-6 flex items-center justify-between animate-fade-up">
                    <Link
                        href={route('careers')}
                        className="inline-flex items-center gap-1.5 font-heading text-sm font-bold text-charcoal/80 transition-colors hover:text-purple"
                    >
                        <span className="text-base leading-none">←</span>
                        <span>All careers</span>
                    </Link>

                    <span className="rounded-full border border-charcoal bg-lavender px-3 py-1 font-heading text-xs font-bold text-charcoal">
                        ✦ +20 XP Career Explored
                    </span>
                </div>

                {/* Hero Banner */}
                <div className="animate-fade-up delay-100">
                    <CareerHeroBanner career={career} />
                </div>

                {/* Sub-Tracks & Specializations Breakdown */}
                {career.tracks && career.tracks.length > 0 && (
                    <div className="animate-fade-up delay-150">
                        <CareerTracksSection
                            tracks={career.tracks}
                            entryRoles={career.entryRoles}
                            careerTitle={career.title}
                        />
                    </div>
                )}

                {/* Row 1: What you'd do & Skills to start with */}
                <div className="mt-6 sm:mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-up delay-150">
                    <CareerChecklistCard
                        title="What you'd do"
                        items={career.whatYouDo}
                    />
                    <CareerChecklistCard
                        title="Skills to start with"
                        items={career.skillsToStart}
                    />
                </div>

                {/* Row 2: Tools you'll meet */}
                <div className="mt-6 sm:mt-8 animate-fade-up delay-200">
                    <CareerToolsSection tools={career.tools} />
                </div>

                {/* Free Learning Launchpad */}
                {career.freeResources && career.freeResources.length > 0 && (
                    <div className="animate-fade-up delay-200">
                        <FreeLearningLaunchpad
                            resources={career.freeResources}
                            careerTitle={career.title}
                        />
                    </div>
                )}

                {/* Row 3: Interactive Learning Roadmap & Beginner Projects */}
                <div className="mt-8 sm:mt-12 animate-fade-up delay-250">
                    <div className="mb-4">
                        <p className="font-heading text-xs sm:text-sm font-bold uppercase tracking-wider text-purple">
                            hands-on learning tracker
                        </p>
                        <h2 className="mt-1 font-heading text-2xl sm:text-3xl font-bold tracking-tight text-charcoal">
                            Your Starter Roadmap
                        </h2>
                        <p className="mt-1 font-sans text-xs sm:text-sm text-muted">
                            Complete beginner milestones at your own pace. Each step earns you +30 XP towards your student level.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <InteractiveChecklistCard
                            careerId={career.id}
                            sectionKey="projects"
                            title="Beginner projects"
                            items={career.beginnerProjects}
                            cardColor="butter"
                            checkBadgeColor="bg-mint"
                        />
                        <InteractiveChecklistCard
                            careerId={career.id}
                            sectionKey="steps"
                            title="Your first steps"
                            items={career.firstSteps}
                            cardColor="white"
                            checkBadgeColor="bg-lavender"
                        />
                    </div>
                </div>

                {/* Bottom Action Controls */}
                <div className="mt-10 sm:mt-14 flex flex-wrap items-center gap-4 animate-fade-up delay-300">
                    <Link
                        href={route('careers')}
                        className="inline-flex items-center justify-center rounded-full border-2 border-charcoal bg-white px-6 py-2.5 font-heading text-sm font-bold text-charcoal shadow-[2.5px_2.5px_0px_#29243A] transition-all hover:-translate-x-[1px] hover:-translate-y-[1px] hover:shadow-[3.5px_3.5px_0px_#29243A] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none"
                    >
                        <span>← Back to all careers</span>
                    </Link>

                    <Link
                        href={route('quiz')}
                        className="inline-flex items-center justify-center gap-1.5 rounded-full border-2 border-charcoal bg-purple px-7 py-3 font-heading text-sm font-bold text-white shadow-[3.5px_3.5px_0px_#29243A] transition-all hover:-translate-x-[1px] hover:-translate-y-[1px] hover:shadow-[4.5px_4.5px_0px_#29243A] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none"
                    >
                        <span>See if it fits you</span>
                        <span className="text-base leading-none">↗</span>
                    </Link>
                </div>
            </div>
        </AppLayout>
    );
}
