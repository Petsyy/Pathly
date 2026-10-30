import { CareerDetail } from '../types';
import { CAREER_COLOR_CLASSES } from '../data/careers';

interface CareerHeroBannerProps {
    career: CareerDetail;
}

export default function CareerHeroBanner({ career }: CareerHeroBannerProps) {
    const colorBg = CAREER_COLOR_CLASSES[career.color] || 'bg-lavender';

    return (
        <div
            className={`relative overflow-hidden rounded-[2rem] sm:rounded-[2.5rem] border-2 border-charcoal ${colorBg} p-6 sm:p-10 md:p-12 shadow-[5px_5px_0px_#29243A]`}
        >
            {/* Top Right Decorative Sparkle */}
            <span
                className="absolute top-5 right-6 sm:top-6 sm:right-8 text-2xl sm:text-3xl text-purple select-none pointer-events-none"
                aria-hidden="true"
            >
                ✦
            </span>

            <div className="flex flex-col sm:flex-row sm:items-start gap-6 sm:gap-8">
                {/* Tilted White Squircle Icon */}
                <div
                    className="flex h-20 w-20 sm:h-24 sm:w-24 shrink-0 items-center justify-center rounded-[1.5rem] sm:rounded-[1.75rem] border-2 border-charcoal bg-white text-charcoal shadow-[2.5px_2.5px_0px_#29243A] -rotate-3 transition-transform hover:rotate-0 hover:scale-105"
                >
                    <div className="scale-125">{career.icon}</div>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                    <p className="font-heading text-xs font-bold uppercase tracking-wider text-charcoal/80">
                        {career.persona}
                    </p>

                    <h1 className="mt-1 font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-charcoal leading-[1.1]">
                        {career.title}
                    </h1>

                    <p className="mt-3.5 max-w-2xl font-sans text-sm sm:text-base leading-relaxed text-charcoal/85">
                        {career.description}
                    </p>
                </div>
            </div>
        </div>
    );
}

