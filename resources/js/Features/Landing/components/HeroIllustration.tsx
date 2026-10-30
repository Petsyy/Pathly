import FloatingCareerCard from '@/Features/Careers/components/FloatingCareerCard';
import { getCareerById } from '@/Features/Careers/data/careers';

export default function HeroIllustration() {
    const codeCareer = getCareerById('software-development');
    const designCareer = getCareerById('ui-ux-design');
    const dataCareer = getCareerById('data-and-ai');

    return (
        <div className="relative flex justify-center lg:col-span-5">
            {/* Top sparkle */}
            <span className="absolute -top-5 left-2 z-30 select-none text-2xl text-purple sm:-top-6 sm:left-1">
                ✦
            </span>

            {/* Lavender dotted backdrop */}
            <div
                className="relative h-[420px] w-[310px] rounded-[2.5rem] bg-[#F1EBFC] sm:h-[435px] sm:w-[340px]"
                style={{
                    backgroundImage:
                        'radial-gradient(rgba(139, 92, 246, 0.28) 1.5px, transparent 1.5px)',
                    backgroundSize: '24px 24px',
                }}
            >
                {/* Playful Tag */}
                <span className="absolute -top-5 right-5 -rotate-6 whitespace-nowrap font-heading text-xs font-semibold text-purple/80 select-none sm:-top-6 sm:right-6 sm:text-sm">
                    which one is you?
                </span>

                {/* Card 1: Code Creator */}
                {codeCareer && (
                    <FloatingCareerCard
                        title="Code Creator"
                        subtitle={codeCareer.title}
                        tag="</>"
                        color={codeCareer.color}
                        rotationClass="-rotate-6"
                        className="absolute top-4 -left-7 z-10 sm:top-5 sm:-left-9"
                        icon={codeCareer.icon}
                    />
                )}

                {/* Card 2: Design Thinker */}
                {designCareer && (
                    <FloatingCareerCard
                        title="Design Thinker"
                        subtitle={designCareer.title}
                        tag="Aa"
                        color={designCareer.color}
                        rotationClass="rotate-[1.5deg]"
                        className="absolute top-[115px] -right-6 z-20 sm:top-[120px] sm:-right-8"
                        icon={designCareer.icon}
                    />
                )}

                {/* Card 3: Data Explorer */}
                {dataCareer && (
                    <FloatingCareerCard
                        title="Data Explorer"
                        subtitle={dataCareer.title}
                        tag="%"
                        color={dataCareer.color}
                        rotationClass="-rotate-[1.5deg]"
                        className="absolute top-[220px] -left-5 z-10 sm:top-[228px] sm:-left-7"
                        icon={dataCareer.icon}
                    />
                )}

                {/* Bottom decorative curve */}
                <svg
                    className="pointer-events-none absolute -bottom-5 -left-8 w-28 select-none text-charcoal/40 sm:-bottom-6 sm:-left-10 sm:w-32"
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
                <span className="absolute bottom-6 -right-3 select-none text-sm text-charcoal sm:bottom-7 sm:-right-4">
                    ✦
                </span>
            </div>
        </div>
    );
}

