interface CareerProjectsCardProps {
    projects: string[];
}

export default function CareerProjectsCard({ projects }: CareerProjectsCardProps) {
    return (
        <div className="rounded-[1.75rem] sm:rounded-3xl border-2 border-charcoal bg-butter p-6 sm:p-7 shadow-[4px_4px_0px_#29243A] transition-all duration-300 hover:-translate-y-1 hover:shadow-[6px_6px_0px_#29243A]">
            <h3 className="font-heading text-xl sm:text-2xl font-bold text-charcoal tracking-tight mb-4">
                Beginner projects
            </h3>

            <ol className="space-y-3.5">
                {projects.map((project, index) => (
                    <li key={project} className="flex items-start gap-2.5">
                        <span className="font-heading font-bold text-base text-purple shrink-0 mt-0.5">
                            {index + 1}.
                        </span>
                        <span className="font-sans text-sm sm:text-base font-semibold text-charcoal leading-snug">
                            {project}
                        </span>
                    </li>
                ))}
            </ol>
        </div>
    );
}

