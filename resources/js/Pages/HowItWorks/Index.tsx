import AppLayout from '@/Layouts/AppLayout';
import HowItWorksStep from '@/Features/Landing/components/HowItWorksStep';
import { HOW_IT_WORKS_STEPS } from '@/Features/Landing/data/howItWorks';
import Button from '@/Components/ui/Button';

export default function HowItWorks() {
    return (
        <AppLayout title="How It Works">
            <section className="py-8 sm:py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-8">
                    {/* Page Header */}
                    <div className="max-w-xl animate-fade-up">
                        <p className="font-heading text-sm font-semibold tracking-wide text-purple sm:text-base">
                            the plan, in three tiny steps
                        </p>
                        <h1 className="mt-1 font-heading text-3xl font-bold tracking-tight text-charcoal sm:text-5xl lg:text-[54px] lg:leading-[1.1]">
                            How it works
                        </h1>
                    </div>

                    {/* 3-Step Process Grid */}
                    <div className="relative mt-10 grid grid-cols-1 gap-10 sm:mt-16 md:grid-cols-3 md:gap-10 lg:gap-16 animate-fade-up delay-100">
                        {/* Doodle Arrow: Step 1 → Step 2 */}
                        <div className="pointer-events-none absolute top-6 left-[28%] hidden w-16 select-none md:block lg:left-[29%] lg:w-20">
                            <svg
                                viewBox="0 0 80 30"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                className="w-full text-charcoal/35"
                                aria-hidden="true"
                            >
                                <path
                                    d="M2 15C15 5 28 25 45 12C55 5 65 14 75 16"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                />
                                <path
                                    d="M68 9L76 16L69 22"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </div>

                        {/* Doodle Arrow: Step 2 → Step 3 */}
                        <div className="pointer-events-none absolute top-8 left-[63%] hidden w-16 select-none md:block lg:left-[64%] lg:w-20">
                            <svg
                                viewBox="0 0 80 30"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                className="w-full text-charcoal/35"
                                aria-hidden="true"
                            >
                                <path
                                    d="M2 18C15 8 28 26 45 15C55 8 65 16 75 17"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                />
                                <path
                                    d="M68 10L76 17L69 23"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </div>

                        {/* Steps */}
                        {HOW_IT_WORKS_STEPS.map((item) => (
                            <HowItWorksStep key={item.step} stepItem={item} />
                        ))}
                    </div>

                    {/* How We Pick Your Matches — Explainer Card */}
                    <div className="mx-auto mt-14 max-w-3xl sm:mt-24 animate-fade-up delay-200">
                        <div className="rounded-3xl border-2 border-dashed border-charcoal/40 bg-white p-6 sm:p-10 lg:p-12">
                            <h2 className="font-heading text-2xl font-bold text-charcoal sm:text-3xl">
                                How we pick your matches
                            </h2>
                            <p className="mt-3.5 font-sans text-sm leading-relaxed text-muted sm:mt-4 sm:text-lg">
                                Every answer adds a few points to the careers it relates to.
                                After the last question, we show the three careers with the
                                most points. It's a simple, honest starting point — not a
                                verdict. Curious about another path? Explore it anyway!
                            </p>

                            <div className="mt-6 sm:mt-8">
                                <Button href={route('quiz')} size="lg" className="w-full sm:w-auto text-center justify-center">
                                    <span>Take the Career Quiz</span>
                                    <span className="text-lg">↗</span>
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </AppLayout>
    );
}

