import { useState, useEffect } from 'react';
import AppLayout from '@/Layouts/AppLayout';
import { QuizResult } from '@/Features/Quiz/types';
import QuizResultsView from '@/Features/Quiz/components/QuizResultsView';
import { router } from '@inertiajs/react';
import Button from '@/Components/ui/Button';

export default function QuizResults() {
    const [result, setResult] = useState<QuizResult | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        try {
            const saved = localStorage.getItem('pathly_quiz_results');
            if (saved) {
                const parsed = JSON.parse(saved);
                if (parsed.topCareers && parsed.topCareers.length > 0) {
                    setResult(parsed);
                }
            }
        } catch (e) {
            // Ignore
        } finally {
            setIsLoading(false);
        }
    }, []);

    function handleRetake() {
        try {
            localStorage.removeItem('pathly_quiz_state_v1');
            localStorage.removeItem('pathly_quiz_results');
        } catch (e) {
            // Ignore
        }
        router.visit(route('quiz'));
    }

    if (isLoading) {
        return (
            <AppLayout title="Career Matches" showFooter={false}>
                <div className="mx-auto max-w-5xl px-4 py-16 text-center">
                    <p className="font-heading text-lg text-muted animate-pulse">
                        Loading your matches...
                    </p>
                </div>
            </AppLayout>
        );
    }

    if (!result) {
        return (
            <AppLayout title="Career Matches" showFooter={false}>
                <div className="mx-auto max-w-xl px-4 py-20 text-center">
                    <div className="inline-flex h-16 w-16 items-center justify-center rounded-3xl border-2 border-charcoal bg-butter text-3xl shadow-[3px_3px_0px_#29243A]">
                        ✦
                    </div>
                    <h1 className="mt-6 font-heading text-3xl sm:text-4xl font-bold text-charcoal">
                        No quiz results yet!
                    </h1>
                    <p className="mt-3 font-sans text-base text-muted leading-relaxed">
                        Take our quick 8-question career quiz to discover which IT paths match your interests.
                    </p>
                    <div className="mt-8">
                        <Button href={route('quiz')} size="lg">
                            <span>Start the Quiz</span>
                            <span>↗</span>
                        </Button>
                    </div>
                </div>
            </AppLayout>
        );
    }

    return (
        <AppLayout title="Your Career Matches" showFooter={false}>
            <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
                <QuizResultsView result={result} onRetake={handleRetake} />
            </div>
        </AppLayout>
    );
}

