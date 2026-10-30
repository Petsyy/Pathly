import { useState, useEffect, FormEventHandler } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Register() {
    const [guestSummary, setGuestSummary] = useState<{
        totalXp: number;
        hasQuiz: boolean;
        activitiesCount: number;
    } | null>(null);

    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
        guest_progress: null as any,
    });

    // Detect and package guest progress to migrate
    useEffect(() => {
        try {
            const gamification = localStorage.getItem('pathly_gamification_v1');
            const quizResults = localStorage.getItem('pathly_quiz_results');

            if (gamification || quizResults) {
                const parsedGamification = gamification ? JSON.parse(gamification) : {};
                const parsedQuiz = quizResults ? JSON.parse(quizResults) : null;

                const xp = parsedGamification.totalXp || 0;
                const activities = parsedGamification.completedActivities || [];

                if (xp > 0 || parsedQuiz || activities.length > 0) {
                    setGuestSummary({
                        totalXp: xp,
                        hasQuiz: Boolean(parsedQuiz),
                        activitiesCount: activities.length,
                    });

                    setData('guest_progress', {
                        total_xp: xp,
                        completed_quiz: Boolean(parsedGamification.completedQuiz || parsedQuiz),
                        explored_careers: parsedGamification.exploredCareers || [],
                        completed_activities: activities,
                        quiz_result: parsedQuiz,
                    });
                }
            }
        } catch (e) {
            // Ignore
        }
    }, []);

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('register'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <div
            className="min-h-screen bg-cream font-sans text-charcoal flex flex-col justify-center py-12 sm:px-6 lg:px-8 selection:bg-lavender"
            style={{
                backgroundImage:
                    'radial-gradient(rgba(139, 92, 246, 0.18) 1.5px, transparent 1.5px)',
                backgroundSize: '24px 24px',
            }}
        >
            <Head title="Create Free Account" />

            <div className="sm:mx-auto sm:w-full sm:max-w-md text-center mb-6">
                <Link
                    href={route('welcome')}
                    className="inline-flex items-center gap-1 font-heading text-3xl font-bold tracking-tight text-charcoal hover:opacity-90"
                >
                    <span className="text-purple text-2xl leading-none">✦</span>
                    <span>pathly</span>
                    <span className="text-purple">.</span>
                </Link>
                <h2 className="mt-3 font-heading text-2xl sm:text-3xl font-bold text-charcoal">
                    Save your progress permanently
                </h2>
                <p className="mt-1 font-sans text-sm text-muted">
                    Keep your quiz recommendations and roadmap XP across all devices.
                </p>
            </div>

            <div className="sm:mx-auto sm:w-full sm:max-w-md px-4 sm:px-0">
                <div className="rounded-[2.25rem] border-2 border-charcoal bg-white p-7 sm:p-9 shadow-[5px_5px_0px_#29243A]">
                    {/* Guest Progress Notice */}
                    {guestSummary && guestSummary.totalXp > 0 && (
                        <div className="mb-5 rounded-2xl border-2 border-charcoal bg-mint/50 p-3.5 shadow-[2px_2px_0px_#29243A] flex items-center gap-3">
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-charcoal bg-white font-bold text-charcoal text-sm">
                                ✦
                            </span>
                            <p className="font-sans text-xs font-semibold text-charcoal leading-snug">
                                Great news! Your <span className="font-bold text-purple">{guestSummary.totalXp} XP</span> and saved quiz matches will automatically sync to your new account.
                            </p>
                        </div>
                    )}

                    <form onSubmit={submit} className="space-y-4">
                        {/* Name */}
                        <div>
                            <label
                                htmlFor="name"
                                className="block font-heading text-xs font-bold uppercase tracking-wider text-charcoal mb-1"
                            >
                                Your Name
                            </label>
                            <input
                                id="name"
                                type="text"
                                name="name"
                                value={data.name}
                                autoComplete="name"
                                onChange={(e) => setData('name', e.target.value)}
                                className="w-full rounded-2xl border-2 border-charcoal bg-cream px-4 py-2.5 font-sans text-sm text-charcoal shadow-[2px_2px_0px_#29243A] focus:outline-none focus:ring-2 focus:ring-purple transition-all"
                                required
                            />
                            {errors.name && (
                                <p className="mt-1 font-sans text-xs font-bold text-red-600">
                                    {errors.name}
                                </p>
                            )}
                        </div>

                        {/* Email */}
                        <div>
                            <label
                                htmlFor="email"
                                className="block font-heading text-xs font-bold uppercase tracking-wider text-charcoal mb-1"
                            >
                                Email Address
                            </label>
                            <input
                                id="email"
                                type="email"
                                name="email"
                                value={data.email}
                                autoComplete="username"
                                onChange={(e) => setData('email', e.target.value)}
                                className="w-full rounded-2xl border-2 border-charcoal bg-cream px-4 py-2.5 font-sans text-sm text-charcoal shadow-[2px_2px_0px_#29243A] focus:outline-none focus:ring-2 focus:ring-purple transition-all"
                                required
                            />
                            {errors.email && (
                                <p className="mt-1 font-sans text-xs font-bold text-red-600">
                                    {errors.email}
                                </p>
                            )}
                        </div>

                        {/* Password */}
                        <div>
                            <label
                                htmlFor="password"
                                className="block font-heading text-xs font-bold uppercase tracking-wider text-charcoal mb-1"
                            >
                                Password (min. 8 characters)
                            </label>
                            <input
                                id="password"
                                type="password"
                                name="password"
                                value={data.password}
                                autoComplete="new-password"
                                onChange={(e) => setData('password', e.target.value)}
                                className="w-full rounded-2xl border-2 border-charcoal bg-cream px-4 py-2.5 font-sans text-sm text-charcoal shadow-[2px_2px_0px_#29243A] focus:outline-none focus:ring-2 focus:ring-purple transition-all"
                                required
                            />
                            {errors.password && (
                                <p className="mt-1 font-sans text-xs font-bold text-red-600">
                                    {errors.password}
                                </p>
                            )}
                        </div>

                        {/* Confirm Password */}
                        <div>
                            <label
                                htmlFor="password_confirmation"
                                className="block font-heading text-xs font-bold uppercase tracking-wider text-charcoal mb-1"
                            >
                                Confirm Password
                            </label>
                            <input
                                id="password_confirmation"
                                type="password"
                                name="password_confirmation"
                                value={data.password_confirmation}
                                autoComplete="new-password"
                                onChange={(e) => setData('password_confirmation', e.target.value)}
                                className="w-full rounded-2xl border-2 border-charcoal bg-cream px-4 py-2.5 font-sans text-sm text-charcoal shadow-[2px_2px_0px_#29243A] focus:outline-none focus:ring-2 focus:ring-purple transition-all"
                                required
                            />
                            {errors.password_confirmation && (
                                <p className="mt-1 font-sans text-xs font-bold text-red-600">
                                    {errors.password_confirmation}
                                </p>
                            )}
                        </div>

                        {/* Submit Button */}
                        <div className="pt-2">
                            <button
                                type="submit"
                                disabled={processing}
                                className="w-full inline-flex items-center justify-center gap-2 rounded-full border-2 border-charcoal bg-purple py-3 font-heading text-sm font-bold text-white shadow-[3px_3px_0px_#29243A] hover:-translate-y-[1px] hover:shadow-[4px_4px_0px_#29243A] active:translate-y-0 active:shadow-none transition-all cursor-pointer disabled:opacity-50"
                            >
                                <span>{processing ? 'Creating account...' : 'Create Free Account'}</span>
                                <span className="text-base">↗</span>
                            </button>
                        </div>
                    </form>

                    {/* Switch to Login */}
                    <div className="mt-6 pt-5 border-t-2 border-dashed border-charcoal/15 text-center">
                        <p className="font-sans text-xs text-muted">
                            Already have an account?{' '}
                            <Link
                                href={route('login')}
                                className="font-bold text-purple underline underline-offset-4 hover:text-charcoal transition-colors"
                            >
                                Log in
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

