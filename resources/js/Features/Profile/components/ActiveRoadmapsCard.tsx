import { Link } from '@inertiajs/react';
import { useGamification } from '@/Features/Gamification/context/GamificationContext';
import { CAREER_PATHS } from '@/Features/Careers/data/careers';
import { CAREER_DETAILS } from '@/Features/Careers/data/careerDetails';

export default function ActiveRoadmapsCard() {
    const { state } = useGamification();

    const activeRoadmaps = CAREER_PATHS.map((career) => {
        const details = CAREER_DETAILS[career.id];
        const totalItems = (details?.firstSteps?.length || 0) + (details?.beginnerProjects?.length || 0);
        const doneItems = state.completedActivities.filter((actId) =>
            actId.startsWith(`${career.id}-`),
        ).length;
        const percentage = totalItems > 0 ? Math.round((doneItems / totalItems) * 100) : 0;

        return { career, totalItems, doneItems, percentage };
    }).filter((item) => item.doneItems > 0);

    if (activeRoadmaps.length === 0) {
        return (
            <div className="rounded-3xl border-2 border-charcoal bg-white p-6 sm:p-8 shadow-[4px_4px_0px_#29243A] space-y-4">
                <div className="flex items-center gap-2">
                    <span className="font-heading text-xs font-bold uppercase tracking-wider text-purple">
                        Learning Roadmaps
                    </span>
                    <span className="text-purple text-xs select-none">✦</span>
                </div>

                <div className="rounded-2xl border-2 border-dashed border-charcoal/20 bg-cream/40 p-6 text-center space-y-3">
                    <p className="font-heading text-base font-bold text-charcoal">
                        No in-progress roadmaps yet
                    </p>
                    <p className="font-sans text-xs text-muted max-w-md mx-auto">
                        Explore any career guide and check off your first starter project or milestone. Your progress and +30 XP rewards will appear right here!
                    </p>
                    <div className="pt-1">
                        <Link
                            href={route('careers')}
                            className="inline-flex items-center gap-1.5 rounded-full border-2 border-charcoal bg-white px-4 py-1.5 font-heading text-xs font-bold text-charcoal shadow-[1.5px_1.5px_0px_#29243A] hover:bg-butter transition-all"
                        >
                            <span>Explore Career Roadmaps</span>
                            <span>→</span>
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="rounded-3xl border-2 border-charcoal bg-white p-6 sm:p-8 shadow-[4px_4px_0px_#29243A] space-y-4">
            <div>
                <h2 className="font-heading text-xl font-bold text-charcoal">
                    In-Progress Roadmaps
                </h2>
                <p className="font-sans text-xs text-muted">
                    Beginner steps and small projects you've started.
                </p>
            </div>

            <div className="space-y-3">
                {activeRoadmaps.map(({ career, doneItems, totalItems, percentage }) => (
                    <div
                        key={career.id}
                        className="rounded-2xl border-2 border-charcoal bg-cream/40 p-4 space-y-2.5"
                    >
                        <div className="flex items-center justify-between">
                            <span className="font-heading text-sm font-bold text-charcoal">
                                {career.title}
                            </span>
                            <span className="font-sans text-xs font-bold text-purple">
                                {doneItems}/{totalItems} tasks ({percentage}%)
                            </span>
                        </div>

                        <div className="h-2 w-full overflow-hidden rounded-full border border-charcoal bg-white">
                            <div
                                className="h-full bg-purple transition-all"
                                style={{ width: `${percentage}%` }}
                            />
                        </div>

                        <div className="text-right">
                            <Link
                                href={route('careers.show', { slug: career.slug })}
                                className="font-heading text-xs font-bold text-charcoal underline underline-offset-2 hover:text-purple"
                            >
                                Continue learning →
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

