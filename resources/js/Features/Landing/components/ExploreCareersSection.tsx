import CareerCard from '@/Features/Careers/components/CareerCard';
import { CAREER_PATHS } from '@/Features/Careers/data/careers';
import RevealOnScroll from '@/Components/common/RevealOnScroll';

export default function ExploreCareersSection() {
    return (
        <section id="explore-careers" className="relative scroll-mt-10 py-12 sm:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-8">
                {/* Header Row */}
                <RevealOnScroll>
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <h2 className="font-heading text-3xl font-bold tracking-tight text-charcoal sm:text-5xl lg:text-[54px] lg:leading-[1.1]">
                                A whole world of tech <br />
                                to explore{' '}
                                <span className="inline-flex items-center gap-1 select-none">
                                    <span className="text-butter text-3xl sm:text-4xl animate-sparkle">✦</span>
                                    <span className="text-peach text-xl sm:text-2xl -mt-3 animate-sparkle delay-200">✦</span>
                                </span>
                            </h2>
                        </div>

                        <p className="max-w-xs font-sans text-base leading-relaxed text-muted sm:text-right sm:text-lg">
                            Different interests, different paths. Find the one that feels right for you.
                        </p>
                    </div>
                </RevealOnScroll>

                {/* 8-Card Responsive Grid */}
                <RevealOnScroll delay={150}>
                    <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 sm:mt-16 sm:gap-7">
                        {CAREER_PATHS.map((career) => (
                            <CareerCard key={career.id} career={career} />
                        ))}
                    </div>
                </RevealOnScroll>
            </div>
        </section>
    );
}

