import Badge from '@/Components/ui/Badge';
import Button from '@/Components/ui/Button';
import { Link } from '@inertiajs/react';

export default function HeroHeadline() {
    return (
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left lg:col-span-7">
            {/* Sticker Badge */}
            <div className="-rotate-2 transition-transform hover:rotate-0 animate-pop">
                <Badge color="butter" size="lg">
                    Your Future, Your Way ✦
                </Badge>
            </div>

            {/* Main Headline */}
            <h1 className="mt-4 font-heading text-[3.25rem] xs:text-[3.6rem] font-bold tracking-tight text-charcoal leading-[1.02] sm:mt-6 sm:text-6xl lg:text-7xl lg:leading-[1.06] animate-fade-up">
                Your future
                <br />
                <span className="relative inline-block text-purple">
                    in tech
                    <svg
                        className="absolute -bottom-2.5 left-0 w-full text-purple sm:-bottom-3.5"
                        height="16"
                        viewBox="0 0 160 12"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden="true"
                    >
                        <path
                            d="M2 7C24 3 50 3 75 7C100 11 130 11 158 6"
                            stroke="currentColor"
                            strokeWidth="4.5"
                            strokeLinecap="round"
                        />
                    </svg>
                </span>{' '}
                looks
                <br />
                good on you.
            </h1>

            {/* Subtitle */}
            <p className="mt-5 max-w-xl font-sans text-lg leading-relaxed text-muted sm:mt-6 sm:text-xl animate-fade-up delay-150 mx-auto lg:mx-0">
                Not sure which IT career fits you? Answer a few fun questions and discover the tech paths that match your interests.
            </p>

            {/* Actions */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 sm:gap-6 w-full sm:w-auto animate-fade-up delay-300">
                <Button
                    href={route('quiz')}
                    size="lg"
                    className="w-full max-w-[320px] sm:w-auto sm:max-w-none text-center justify-center py-3.5 sm:py-4 px-8 text-base mx-auto sm:mx-0"
                >
                    <span>Take the Career Quiz</span>
                    <span className="text-lg">↗</span>
                </Button>

                <Link
                    href={route('careers')}
                    className="font-sans text-base font-bold text-charcoal underline decoration-2 underline-offset-4 transition-colors hover:text-purple text-center py-1 whitespace-nowrap"
                >
                    Or explore careers first
                </Link>
            </div>
        </div>
    );
}

