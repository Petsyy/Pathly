import { ReactNode } from 'react';
import { Link } from '@inertiajs/react';

export interface ButtonProps {
    href?: string;
    children: ReactNode;
    variant?: 'primary' | 'secondary';
    size?: 'sm' | 'md' | 'lg';
    className?: string;
    onClick?: () => void;
}

export default function Button({
    href,
    children,
    variant = 'primary',
    size = 'md',
    className = '',
    onClick,
}: ButtonProps) {
    const baseClasses =
        'inline-flex items-center justify-center gap-2 rounded-full border-2 border-charcoal font-sans font-bold transition-all';

    const sizeClasses = {
        sm: 'px-5 py-2 text-sm',
        md: 'px-6 py-2.5 text-sm',
        lg: 'px-7 py-3.5 text-base shadow-[3.5px_3.5px_0px_#29243A]',
    };

    const variantClasses = {
        primary:
            'bg-purple text-white shadow-[3px_3px_0px_#29243A] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_#29243A] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none',
        secondary:
            'bg-white text-charcoal shadow-[3px_3px_0px_#29243A] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_#29243A] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none',
    };

    const combinedClasses = `${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${className}`;

    if (href) {
        return (
            <Link href={href} className={combinedClasses}>
                {children}
            </Link>
        );
    }

    return (
        <button type="button" onClick={onClick} className={combinedClasses}>
            {children}
        </button>
    );
}

