import { Link } from '@inertiajs/react';
import { CareerPath } from '../types';
import { CAREER_COLOR_CLASSES } from '../data/careers';

interface CareerCardProps {
    career: CareerPath;
}

export default function CareerCard({ career }: CareerCardProps) {
    const colorBg = CAREER_COLOR_CLASSES[career.color] || 'bg-lavender';

    return (
        <div
            className={`group flex flex-col justify-between rounded-3xl border-2 border-charcoal bg-white p-5 shadow-[3px_3px_0px_#29243A] transition-all duration-300 hover:rotate-0 hover:scale-[1.02] hover:-translate-y-1.5 hover:shadow-[5px_5px_0px_#29243A] hover:z-20 sm:p-7 rotate-0 sm:${career.rotation}`}
        >
            <div>
                {/* Icon Squircle */}
                <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-charcoal text-charcoal shadow-[1px_1px_0px_#29243A] transition-transform duration-300 ease-out group-hover:scale-110 group-hover:rotate-6 ${colorBg}`}
                >
                    {career.icon}
                </div>

                {/* Persona Pretitle */}
                <p className="mt-5 font-heading text-xs font-bold uppercase tracking-wider text-muted sm:mt-6">
                    {career.persona}
                </p>

                {/* Career Title */}
                <h3 className="mt-1 font-heading text-xl font-bold leading-snug text-charcoal sm:mt-1.5">
                    {career.title}
                </h3>

                {/* Beginner-Friendly Description */}
                <p className="mt-2 font-sans text-sm leading-relaxed text-muted sm:mt-2.5">
                    {career.description}
                </p>
            </div>

            {/* Action Link */}
            <div className="mt-6 sm:mt-7">
                <Link
                    href={route('careers.show', career.slug)}
                    className="inline-flex items-center gap-1.5 font-sans text-sm font-bold text-purple transition-all group-hover:translate-x-0.5 hover:underline underline-offset-4"
                >
                    <span>Peek inside</span>
                    <span className="text-base transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        ↗
                    </span>
                </Link>
            </div>
        </div>
    );
}

