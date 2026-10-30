interface CareerChecklistCardProps {
    title: string;
    items: string[];
    checkBadgeColor?: string;
    className?: string;
}

export default function CareerChecklistCard({
    title,
    items,
    checkBadgeColor = 'bg-lavender',
    className = '',
}: CareerChecklistCardProps) {
    return (
        <div
            className={`rounded-[1.75rem] sm:rounded-3xl border-2 border-charcoal bg-white p-6 sm:p-7 shadow-[4px_4px_0px_#29243A] transition-all duration-300 hover:-translate-y-1 hover:shadow-[6px_6px_0px_#29243A] ${className}`}
        >
            <h3 className="font-heading text-xl sm:text-2xl font-bold text-charcoal tracking-tight mb-5">
                {title}
            </h3>

            <ul className="space-y-3.5">
                {items.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                        {/* Checkmark Badge */}
                        <div
                            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-charcoal ${checkBadgeColor} text-charcoal shadow-[1px_1px_0px_#29243A] mt-0.5`}
                            aria-hidden="true"
                        >
                            <svg
                                className="h-3.5 w-3.5"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="3.2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <polyline points="20 6 9 17 4 12" />
                            </svg>
                        </div>

                        {/* Item text */}
                        <span className="font-sans text-sm sm:text-base font-semibold text-charcoal leading-snug">
                            {item}
                        </span>
                    </li>
                ))}
            </ul>
        </div>
    );
}

