import { PropsWithChildren, ReactNode } from 'react';
import { Head, usePage } from '@inertiajs/react';
import Navbar from '@/Components/common/Navbar';
import Footer from '@/Components/common/Footer';
import XpToast from '@/Features/Gamification/components/XpToast';
import { PageProps } from '@/types';

interface Props {
    header?: ReactNode;
    title?: string;
    showFooter?: boolean;
}

export default function AppLayout({
    title,
    header,
    showFooter = true,
    children,
}: PropsWithChildren<Props>) {
    const { flash } = usePage<PageProps>().props;

    return (
        <div className="flex min-h-screen flex-col bg-cream font-sans text-charcoal antialiased selection:bg-lavender selection:text-charcoal">
            {title && <Head title={title} />}

            {/* Pathly Header & Navigation */}
            <Navbar />

            {/* Global XP Rewards Toast */}
            <XpToast />

            {/* Flash Messages */}
            {flash?.success && (
                <div className="mx-auto max-w-7xl px-4 pt-4 sm:px-8">
                    <div className="rounded-2xl border-2 border-charcoal bg-mint p-4 text-sm font-bold text-charcoal shadow-[3px_3px_0px_#29243A]">
                        {flash.success}
                    </div>
                </div>
            )}
            {flash?.error && (
                <div className="mx-auto max-w-7xl px-4 pt-4 sm:px-8">
                    <div className="rounded-2xl border-2 border-charcoal bg-peach p-4 text-sm font-bold text-charcoal shadow-[3px_3px_0px_#29243A]">
                        {flash.error}
                    </div>
                </div>
            )}

            {header && (
                <header className="mx-auto max-w-7xl px-4 py-6 sm:px-8">
                    {header}
                </header>
            )}

            {/* Page Content */}
            <main className="flex-1">{children}</main>

            {/* Pathly Footer */}
            {showFooter && <Footer />}
        </div>
    );
}
