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
                    <div className="max-w-2xl">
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
                                href={route("welcome")}
                                className="font-bold text-charcoal underline underline-offset-4 transition-colors hover:text-purple"
                            >
                                Take the quiz
                            </Link>
                            .
                        </p>
                    </div>

                    {/* 8-Card Responsive Grid */}
                    <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4 sm:gap-7">
                        {CAREER_PATHS.map((career) => (
                            <CareerCard key={career.id} career={career} />
                        ))}
                    </div>
                </div>
            </section>
        </AppLayout>
    );
}
