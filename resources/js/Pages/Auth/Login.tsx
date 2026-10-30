import { useState, useEffect, FormEventHandler } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Login() {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
        guest_progress: null as any,
    });

    // Pick up local guest progress to optionally merge on login
    useEffect(() => {
        try {
            const gamification = localStorage.getItem('pathly_gamification_v1');
            const quizResults = localStorage.getItem('pathly_quiz_results');

            if (gamification || quizResults) {
                const parsedGamification = gamification ? JSON.parse(gamification) : {};
                const parsedQuiz = quizResults ? JSON.parse(quizResults) : null;

                setData('guest_progress', {
                    total_xp: parsedGamification.totalXp || 0,
                    completed_quiz: Boolean(parsedGamification.completedQuiz),
                    explored_careers: parsedGamification.exploredCareers || [],
                    completed_activities: parsedGamification.completedActivities || [],
                    quiz_result: parsedQuiz,
                });
            }
        } catch (e) {
            // Ignore
        }
    }, []);

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('login'), {
            onFinish: () => reset('password'),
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
            <Head title="Log In" />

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
                    Welcome back!
                </h2>
                <p className="mt-1 font-sans text-sm text-muted">
                    Log in to access your saved career paths and learning XP.
                </p>
            </div>

            <div className="sm:mx-auto sm:w-full sm:max-w-md px-4 sm:px-0">
                <div className="rounded-[2.25rem] border-2 border-charcoal bg-white p-7 sm:p-9 shadow-[5px_5px_0px_#29243A]">
                    <form onSubmit={submit} className="space-y-4">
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
                                Password
                            </label>
                            <input
                                id="password"
                                type="password"
                                name="password"
                                value={data.password}
                                autoComplete="current-password"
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

                        {/* Remember Me */}
                        <div className="flex items-center justify-between pt-1">
                            <label className="flex items-center gap-2 cursor-pointer select-none">
                                <input
                                    type="checkbox"
                                    name="remember"
                                    checked={data.remember}
                                    onChange={(e) => setData('remember', e.target.checked)}
                                    className="h-4 w-4 rounded border-2 border-charcoal text-purple focus:ring-purple cursor-pointer"
                                />
                                <span className="font-sans text-xs font-bold text-charcoal">
                                    Remember me
                                </span>
                            </label>
                        </div>

                        {/* Submit Button */}
                        <div className="pt-2">
                            <button
                                type="submit"
                                disabled={processing}
                                className="w-full inline-flex items-center justify-center gap-2 rounded-full border-2 border-charcoal bg-purple py-3 font-heading text-sm font-bold text-white shadow-[3px_3px_0px_#29243A] hover:-translate-y-[1px] hover:shadow-[4px_4px_0px_#29243A] active:translate-y-0 active:shadow-none transition-all cursor-pointer disabled:opacity-50"
                            >
                                <span>{processing ? 'Logging in...' : 'Log In'}</span>
                                <span className="text-base">↗</span>
                            </button>
                        </div>
                    </form>

                    {/* Switch to Register */}
                    <div className="mt-6 pt-5 border-t-2 border-dashed border-charcoal/15 text-center">
                        <p className="font-sans text-xs text-muted">
                            Don't have an account yet?{' '}
                            <Link
                                href={route('register')}
                                className="font-bold text-purple underline underline-offset-4 hover:text-charcoal transition-colors"
                            >
                                Sign up for free
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

