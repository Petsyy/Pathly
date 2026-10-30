interface CareerToolsSectionProps {
    tools: string[];
}

export default function CareerToolsSection({ tools }: CareerToolsSectionProps) {
    return (
        <div className="rounded-[1.75rem] sm:rounded-3xl border-2 border-dashed border-charcoal/60 bg-transparent p-6 sm:p-7">
            <h3 className="font-heading text-xl sm:text-2xl font-bold text-charcoal tracking-tight mb-4">
                Tools you'll meet
            </h3>

            <div className="flex flex-wrap gap-2.5 sm:gap-3">
                {tools.map((tool) => (
                    <span
                        key={tool}
                        className="inline-flex items-center rounded-full border-2 border-charcoal bg-white px-4 py-1.5 font-heading text-xs sm:text-sm font-bold text-charcoal shadow-[1px_1px_0px_#29243A] transition-transform hover:-translate-y-0.5"
                    >
                        {tool}
                    </span>
                ))}
            </div>
        </div>
    );
}

