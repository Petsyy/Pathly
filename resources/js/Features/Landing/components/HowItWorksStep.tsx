import { StepItem, BADGE_COLOR_CLASSES } from '../data/howItWorks';

interface HowItWorksStepProps {
    stepItem: StepItem;
}

export default function HowItWorksStep({ stepItem }: HowItWorksStepProps) {
    const badgeBg = BADGE_COLOR_CLASSES[stepItem.badgeColor] || 'bg-butter';

    return (
        <div className="group flex flex-col">
            {/* Big Purple Step Number */}
            <span className="font-heading text-6xl font-bold tracking-tight text-purple sm:text-7xl transition-transform duration-300 group-hover:-translate-y-1">
                {stepItem.step}
            </span>

            {/* Icon Badge + Step Title */}
            <div className="mt-4 flex items-center gap-3">
                <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-charcoal text-charcoal shadow-[1px_1px_0px_#29243A] transition-transform duration-200 group-hover:scale-115 group-hover:rotate-6 ${badgeBg}`}
                >
                    {stepItem.icon}
                </div>
                <h3 className="font-heading text-xl font-bold text-charcoal sm:text-[22px] transition-colors group-hover:text-purple">
                    {stepItem.title}
                </h3>
            </div>

            {/* Description */}
            <p className="mt-3 font-sans text-sm leading-relaxed text-muted sm:text-base">
                {stepItem.description}
            </p>

            {/* Micro Note */}
            <span className="mt-3 font-sans text-xs font-bold text-purple sm:text-sm">
                {stepItem.note}
            </span>
        </div>
    );
}

