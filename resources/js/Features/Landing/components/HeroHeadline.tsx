import Badge from '@/Components/ui/Badge';
import Button from '@/Components/ui/Button';

export default function HeroHeadline() {
    return (
        <div className="flex flex-col items-start lg:col-span-7">
            {/* Sticker Badge */}
            <div className="-rotate-2 transition-transform hover:rotate-0">
                <Badge color="butter" size="lg">
                    Your Future, Your Way ✦
                </Badge>
            </div>

            {/* Main Headline */}
            <h1 className="mt-4 font-heading text-5xl font-bold tracking-tight text-charcoal sm:mt-5 sm:text-6xl lg:text-7xl lg:leading-[1.08]">
                Your future
                <br />
                <span className="relative inline-block text-purple">
                    in tech
                    <svg
                        className="absolute -bottom-2.5 left-0 w-full text-purple sm:-bottom-3"
                        height="14"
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
                </span>{' '}
                looks
                <br />
                good on you.
            </h1>

            {/* Subtitle */}
            <p className="mt-6 max-w-xl font-sans text-lg leading-relaxed text-muted sm:text-xl">
                Not sure which IT career fits you? Answer a few fun questions and discover the tech paths that match your interests.
            </p>

            {/* Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-5 sm:gap-6">
                <Button href={route('welcome')} size="lg">
                    <span>Take the Career Quiz</span>
                    <span className="text-lg">↗</span>
                </Button>

                <a
                    href="#explore-careers"
                    className="font-sans text-base font-bold text-charcoal underline decoration-2 underline-offset-4 transition-colors hover:text-purple"
                >
                    Or explore careers first
                </a>
            </div>
        </div>
    );
}

