import FloatingCareerCard from '@/Features/Careers/components/FloatingCareerCard';
import { getCareerById } from '@/Features/Careers/data/careers';

export default function HeroIllustration() {
    const codeCareer = getCareerById('software-development');
    const designCareer = getCareerById('ui-ux-design');
    const dataCareer = getCareerById('data-and-ai');

    return (
        <div className="relative hidden lg:flex justify-center lg:col-span-5 max-w-full overflow-visible pt-8 pb-8 sm:pt-8 sm:pb-0">
            {/* Top sparkle */}
            <span className="absolute top-2 left-4 z-30 select-none text-2xl text-purple sm:-top-5 sm:left-1 animate-sparkle">
                ✦
            </span>

            {/* Lavender dotted backdrop */}
            <div
                className="relative h-[415px] w-[300px] xs:w-[320px] rounded-[2.25rem] bg-[#F1EBFC] sm:h-[435px] sm:w-[340px] sm:rounded-[2.5rem]"
                style={{
                    backgroundImage:
                        'radial-gradient(rgba(139, 92, 246, 0.28) 1.5px, transparent 1.5px)',
                    backgroundSize: '24px 24px',
                }}
            >
                {/* Playful Tag */}
                <span className="absolute -top-7 right-3 z-30 -rotate-6 whitespace-nowrap font-heading text-xs font-bold text-purple select-none sm:-top-8 sm:right-5 sm:text-sm">
                    which one is you?
                </span>

                {/* Card 1: Code Creator */}
                {codeCareer && (
                    <FloatingCareerCard
                        title="Code Creator"
                        subtitle={codeCareer.title}
                        tag="</>"
                        color={codeCareer.color}
                        rotationClass="-rotate-2 sm:-rotate-6"
                        className="absolute top-4 -left-2 sm:top-6 sm:-left-9 scale-[0.96] sm:scale-100 origin-left"
                        icon={codeCareer.icon}
                        floatAnimation="float"
                    />
                )}

                {/* Card 2: Design Thinker */}
                {designCareer && (
                    <FloatingCareerCard
                        title="Design Thinker"
                        subtitle={designCareer.title}
                        tag="Aa"
                        color={designCareer.color}
                        rotationClass="rotate-[1deg] sm:rotate-[1.5deg]"
                        className="absolute top-[116px] -right-2 sm:top-[120px] sm:-right-8 scale-[0.96] sm:scale-100 origin-right"
                        icon={designCareer.icon}
                        floatAnimation="float-reverse"
                    />
                )}

                {/* Card 3: Data Explorer */}
                {dataCareer && (
                    <FloatingCareerCard
                        title="Data Explorer"
                        subtitle={dataCareer.title}
                        tag="%"
                        color={dataCareer.color}
                        rotationClass="-rotate-[1deg] sm:-rotate-[1.5deg]"
                        className="absolute top-[220px] -left-1 sm:top-[228px] sm:-left-7 scale-[0.96] sm:scale-100 origin-left"
                        icon={dataCareer.icon}
                        floatAnimation="float"
                    />
                )}

                {/* Bottom decorative curve */}
                <svg
                    className="pointer-events-none absolute -bottom-4 -left-4 w-24 select-none text-charcoal/40 sm:-bottom-6 sm:-left-10 sm:w-32"
                    viewBox="0 0 120 35"
                    fill="none"
                    aria-hidden="true"
                >
                    <path
                        d="M5 25C20 25 25 10 45 10C65 10 70 28 95 28C110 28 115 15 125 18"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                    />
                </svg>

                {/* Bottom-right sparkle */}
                <span className="absolute bottom-5 right-0 select-none text-sm text-charcoal sm:bottom-7 sm:-right-4 animate-sparkle delay-200">
                    ✦
                </span>
            </div>
        </div>
    );
}

