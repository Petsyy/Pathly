import HowItWorksStep from './HowItWorksStep';
import { HOW_IT_WORKS_STEPS } from '../data/howItWorks';
import RevealOnScroll from '@/Components/common/RevealOnScroll';

export default function HowItWorksSection() {
    return (
        <section id="how-it-works" className="relative scroll-mt-10 py-12 sm:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-8">
                {/* Header */}
                <RevealOnScroll>
                    <div className="max-w-xl">
                        <p className="font-heading text-sm font-semibold tracking-wide text-purple sm:text-base">
                            the plan, in three tiny steps
                        </p>
                        <h2 className="mt-1 font-heading text-3xl font-bold tracking-tight text-charcoal sm:text-5xl lg:text-[54px] lg:leading-[1.1]">
                            How it works
                        </h2>
                    </div>
                </RevealOnScroll>

                {/* 3-Step Process Grid */}
                <RevealOnScroll delay={150}>
                    <div className="relative mt-10 grid grid-cols-1 gap-10 sm:mt-16 md:grid-cols-3 md:gap-10 lg:gap-16">
                        {/* Doodle Arrow: Step 1 to Step 2 */}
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

                        {/* Doodle Arrow: Step 2 to Step 3 */}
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
                </RevealOnScroll>
            </div>
        </section>
    );
}

