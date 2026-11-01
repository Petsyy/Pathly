import Button from '@/Components/ui/Button';
import RevealOnScroll from '@/Components/common/RevealOnScroll';

export default function CtaBanner() {
    return (
        <section className="relative pb-16 sm:pb-28">
            <div className="mx-auto max-w-7xl px-4 sm:px-8">
                <RevealOnScroll>
                    <div className="relative overflow-hidden rounded-[2rem] border-2 border-charcoal bg-mint p-6 text-center shadow-[4px_4px_0px_#29243A] sm:rounded-[2.5rem] sm:p-14 sm:shadow-[5px_5px_0px_#29243A] lg:p-20">
                        {/* Top-Left Sparkle */}
                        <span className="absolute top-4 left-4 select-none text-xl text-purple sm:top-8 sm:left-8 sm:text-2xl">
                            ✦
                        </span>

                        {/* Bottom-Right Sparkle */}
                        <span className="absolute bottom-4 right-4 select-none text-lg text-charcoal sm:bottom-8 sm:right-8 sm:text-xl">
                            ✦
                        </span>

                        {/* Headline */}
                        <h2 className="mx-auto max-w-3xl font-heading text-3xl font-bold tracking-tight text-charcoal sm:text-4xl lg:text-6xl lg:leading-[1.15]">
                            Your next chapter starts with <br className="hidden sm:inline" />
                            a little{' '}
                            <span className="relative inline-block">
                                curiosity.
                                {/* Purple Squiggle Underline */}
                                <svg
                                    className="absolute -bottom-1.5 left-0 w-full text-purple sm:-bottom-3"
                                    height="12"
                                    viewBox="0 0 160 12"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                    aria-hidden="true"
                                >
                                    <path
                                        d="M2 7C24 3 50 3 75 7C100 11 130 11 158 6"
                                        stroke="currentColor"
                                        strokeWidth="4"
                                        strokeLinecap="round"
                                    />
                                </svg>
                            </span>
                        </h2>

                        {/* Supporting Text */}
                        <p className="mx-auto mt-4 max-w-lg font-sans text-sm leading-relaxed text-muted sm:mt-5 sm:text-lg">
                            You don't need to have everything figured out. Start exploring.
                        </p>

                        {/* Action Button */}
                        <div className="mt-6 flex justify-center sm:mt-8">
                            <Button href={route('quiz')} size="lg" className="w-full sm:w-auto">
                                <span>Find My Path</span>
                                <span className="text-lg">↗</span>
                            </Button>
                        </div>
                    </div>
                </RevealOnScroll>
            </div>
        </section>
    );
}

