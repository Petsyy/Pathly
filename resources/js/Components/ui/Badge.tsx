import { ReactNode } from 'react';

export interface BadgeProps {
    children: ReactNode;
    color?: 'butter' | 'lavender' | 'mint' | 'peach';
    size?: 'sm' | 'md' | 'lg';
    className?: string;
}

export default function Badge({
    children,
    color = 'butter',
    size = 'md',
    className = '',
}: BadgeProps) {
    const colorClasses = {
        butter: 'bg-butter',
        lavender: 'bg-lavender',
        mint: 'bg-mint',
        peach: 'bg-peach',
    };

    const sizeClasses = {
        sm: 'px-3.5 py-1 text-xs',
        md: 'px-4.5 py-1.5 text-xs sm:text-[13px]',
        lg: 'px-5 py-2 text-xs sm:text-sm',
    };

    return (
        <span
            className={`inline-flex items-center gap-2 rounded-full border-2 border-charcoal font-heading font-bold uppercase tracking-wider text-charcoal shadow-[2.5px_2.5px_0px_#29243A] ${sizeClasses[size]} ${colorClasses[color]} ${className}`}
        >
            {children}
        </span>
    );
}

