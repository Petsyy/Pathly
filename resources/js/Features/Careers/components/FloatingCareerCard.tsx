import { ReactNode } from 'react';
import { CareerColor } from '../types';
import { CAREER_COLOR_CLASSES } from '../data/careers';

export interface FloatingCareerCardProps {
    title: string;
    subtitle: string;
    tag: string;
    color: CareerColor;
    icon: ReactNode;
    rotationClass?: string;
    className?: string;
    floatAnimation?: 'float' | 'float-reverse' | 'none';
}

export default function FloatingCareerCard({
    title,
    subtitle,
    tag,
    color,
    icon,
    rotationClass = '',
    className = '',
    floatAnimation = 'none',
}: FloatingCareerCardProps) {
    const colorBg = CAREER_COLOR_CLASSES[color] || 'bg-lavender';
    const floatClass =
        floatAnimation === 'float'
            ? 'animate-float'
            : floatAnimation === 'float-reverse'
              ? 'animate-float-reverse'
              : '';

    return (
        <div
            className={`transition-all duration-300 hover:rotate-0 hover:scale-105 hover:z-30 ${rotationClass} ${className}`}
        >
            <div
                className={`flex h-[128px] w-[270px] flex-col justify-between rounded-2xl border-2 border-charcoal bg-white p-4 shadow-[4px_4px_0px_#29243A] sm:w-[285px] ${floatClass}`}
            >
                <div className="flex items-center justify-between">
                    <div
                        className={`flex h-11 w-11 items-center justify-center rounded-2xl border-2 border-charcoal text-charcoal shadow-[1px_1px_0px_#29243A] ${colorBg}`}
                    >
                        {icon}
                    </div>

                    <span className="rounded-full border-2 border-charcoal bg-butter px-2.5 py-0.5 text-xs font-bold text-charcoal shadow-[1px_1px_0px_#29243A]">
                        {tag}
                    </span>
                </div>

                <div>
                    <h3 className="font-heading text-lg font-bold leading-tight text-charcoal">
                        {title}
                    </h3>
                    <p className="font-sans text-xs font-semibold text-muted">
                        {subtitle}
                    </p>
                </div>
            </div>
        </div>
    );
}

