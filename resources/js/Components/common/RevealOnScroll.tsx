import { ReactNode, useEffect, useRef, useState } from 'react';

interface RevealOnScrollProps {
    children: ReactNode;
    className?: string;
    delay?: number;
    threshold?: number;
    rootMargin?: string;
    direction?: 'up' | 'down' | 'none';
}

export default function RevealOnScroll({
    children,
    className = '',
    delay = 0,
    threshold = 0.1,
    rootMargin = '0px 0px -40px 0px',
    direction = 'up',
}: RevealOnScrollProps) {
    const ref = useRef<HTMLDivElement>(null);
    const [isInView, setIsInView] = useState(() => {
        if (typeof window === 'undefined') return true;
        return !('IntersectionObserver' in window);
    });

    useEffect(() => {
        if (isInView) return;

        const prefersReducedMotion =
            typeof window !== 'undefined' &&
            window.matchMedia &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (prefersReducedMotion) {
            setIsInView(true);
            return;
        }

        const element = ref.current;
        if (!element) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsInView(true);
                    observer.unobserve(element);
                }
            },
            { threshold, rootMargin },
        );

        observer.observe(element);

        return () => {
            observer.disconnect();
        };
    }, [threshold, rootMargin, isInView]);

    const translateClass =
        direction === 'up'
            ? 'translate-y-8'
            : direction === 'down'
            ? '-translate-y-8'
            : '';

    return (
        <div
            ref={ref}
            className={`${className} transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:transform-none ${
                isInView
                    ? 'opacity-100 translate-y-0'
                    : `opacity-0 ${translateClass}`
            }`}
            style={delay > 0 ? { transitionDelay: `${delay}ms` } : undefined}
        >
            {children}
        </div>
    );
}

