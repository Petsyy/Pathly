import AppLayout from "@/Layouts/AppLayout";
import CareerCard from "@/Features/Careers/components/CareerCard";
import { CAREER_PATHS } from "@/Features/Careers/data/careers";
import { Link } from "@inertiajs/react";

export default function ExploreCareers() {
    return (
        <AppLayout title="Explore Careers">
            <section className="py-8 sm:py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-8">
                    {/* Page Header */}
                    <div className="max-w-2xl animate-fade-up">
                        <p className="font-heading text-sm font-semibold tracking-wide text-purple sm:text-base">
                            the field guide
                        </p>
                        <h1 className="mt-1 font-heading text-3xl font-bold tracking-tight text-charcoal sm:text-5xl lg:text-[54px] lg:leading-[1.1]">
                            Every path, in plain words.
                        </h1>
                        <p className="mt-3.5 max-w-lg font-sans text-base leading-relaxed text-muted sm:mt-4 sm:text-lg">
                            Tap a card to see what the job is really like, what
                            to learn first, and a small project to try. Not sure
                            where to start?{" "}
                            <Link
                                href={route("quiz")}
                                className="font-bold text-charcoal underline underline-offset-4 transition-colors hover:text-purple"
                            >
                                Take the quiz
                            </Link>
                            .
                        </p>
                    </div>

                    {/* 8-Card Responsive Grid */}
                    <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4 sm:gap-7 animate-fade-up delay-100">
                        {CAREER_PATHS.map((career) => (
                            <CareerCard key={career.id} career={career} />
                        ))}
                    </div>

                    {/* Compare Banner */}
                    <div className="mt-14 sm:mt-16 rounded-3xl border-2 border-charcoal bg-lavender/40 p-6 sm:p-8 shadow-[3px_3px_0px_#29243A] flex flex-col sm:flex-row sm:items-center justify-between gap-5 animate-fade-up delay-200">
                        <div className="flex items-center gap-4">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-2 border-charcoal bg-white shadow-[2px_2px_0px_#29243A]">
                                <svg
                                    className="h-6 w-6 text-charcoal"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2.2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                >
                                    <path d="M12 3v17" />
                                    <path d="M5 21h14" />
                                    <path d="M6 7l6-3 6 3" />
                                    <path d="M6 7l-3 7h6l-3-7z" />
                                    <path d="M18 7l-3 7h6l-3-7z" />
                                </svg>
                            </div>
                            <div>
                                <h3 className="font-heading text-lg sm:text-xl font-bold tracking-tight text-charcoal">
                                    Can't decide between two paths?
                                </h3>
                                <p className="font-sans text-xs sm:text-sm text-charcoal/80">
                                    Put them side-by-side to compare daily tasks, coding intensity, and tools.
                                </p>
                            </div>
                        </div>
                        <Link
                            href={route('compare')}
                            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full border-2 border-charcoal bg-white px-5 py-2.5 font-heading text-xs sm:text-sm font-bold text-charcoal shadow-[2px_2px_0px_#29243A] transition-all hover:-translate-y-[1px] hover:shadow-[3px_3px_0px_#29243A] cursor-pointer"
                        >
                            <span>Compare Careers</span>
                            <span className="text-purple">↗</span>
                        </Link>
                    </div>
                </div>
            </section>
        </AppLayout>
    );
}
