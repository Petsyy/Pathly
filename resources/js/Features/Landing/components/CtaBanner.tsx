import Button from '@/Components/ui/Button';

export default function CtaBanner() {
    return (
        <section className="relative pb-20 sm:pb-28">
            <div className="mx-auto max-w-7xl px-6 sm:px-8">
                <div className="relative overflow-hidden rounded-[2.5rem] border-2 border-charcoal bg-mint p-10 text-center shadow-[5px_5px_0px_#29243A] sm:p-16 lg:p-20">
                    {/* Top-Left Sparkle */}
                    <span className="absolute top-6 left-6 select-none text-2xl text-purple sm:top-8 sm:left-8">
                        ✦
                    </span>

                    {/* Bottom-Right Sparkle */}
                    <span className="absolute bottom-6 right-6 select-none text-xl text-charcoal sm:bottom-8 sm:right-8">
                        ✦
                    </span>

                    {/* Headline */}
                    <h2 className="mx-auto max-w-3xl font-heading text-4xl font-bold tracking-tight text-charcoal sm:text-5xl lg:text-6xl lg:leading-[1.15]">
                        Your next chapter starts with <br />
                        a little{' '}
                        <span className="relative inline-block">
                            curiosity.
                            {/* Purple Squiggle Underline */}
                            <svg
                                className="absolute -bottom-2 left-0 w-full text-purple sm:-bottom-3"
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
                    <p className="mx-auto mt-5 max-w-lg font-sans text-base leading-relaxed text-muted sm:text-lg">
                        You don't need to have everything figured out. Start exploring.
                    </p>

                    {/* Action Button */}
                    <div className="mt-8 flex justify-center">
                        <Button href={route('welcome')} size="lg">
                            <span>Find My Path</span>
                            <span className="text-lg">↗</span>
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
}

