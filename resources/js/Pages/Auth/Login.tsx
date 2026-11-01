import { useState, useEffect, FormEventHandler } from "react";
import { Head, Link, useForm } from "@inertiajs/react";

export default function Login() {
    const [showPassword, setShowPassword] = useState(false);

    const { data, setData, post, processing, errors, reset } = useForm({
        email: "",
        password: "",
        remember: false,
        guest_progress: null as any,
    });

    const isRateLimited = Boolean(
        errors.email && errors.email.toLowerCase().includes("too many"),
    );

    // Pick up local guest progress to optionally merge on login
    useEffect(() => {
        try {
            const gamification = localStorage.getItem("pathly_gamification_v1");
            const quizResults = localStorage.getItem("pathly_quiz_results");

            if (gamification || quizResults) {
                const parsedGamification = gamification
                    ? JSON.parse(gamification)
                    : {};
                const parsedQuiz = quizResults ? JSON.parse(quizResults) : null;

                const xp = parsedGamification.totalXp || 0;
                const hasQuiz = Boolean(
                    parsedGamification.completedQuiz || parsedQuiz,
                );
                const activities = parsedGamification.completedActivities || [];

                if (xp > 0 || hasQuiz || activities.length > 0) {
                    setData("guest_progress", {
                        total_xp: xp,
                        completed_quiz: hasQuiz,
                        explored_careers:
                            parsedGamification.exploredCareers || [],
                        completed_activities: activities,
                        quiz_result: parsedQuiz,
                    });
                }
            }
        } catch (e) {
            // Ignore parse errors
        }
    }, []);

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route("login"), {
            onFinish: () => reset("password"),
        });
    };

    return (
        <div
            className="min-h-screen bg-cream font-sans text-charcoal selection:bg-lavender flex flex-col justify-between py-8 px-4 sm:px-6 lg:px-8 animate-page-entrance"
            style={{
                backgroundImage:
                    "radial-gradient(rgba(139, 92, 246, 0.18) 1.5px, transparent 1.5px)",
                backgroundSize: "24px 24px",
            }}
        >
            <Head title="Log In" />

            {/* Top Bar / Brand (Visible on all screen sizes) */}
            <div className="mx-auto w-full max-w-6xl pb-4 flex items-center justify-between">
                <Link
                    href={route("welcome")}
                    className="inline-flex items-center gap-1 font-heading text-2xl sm:text-3xl font-bold tracking-tight text-charcoal transition-opacity hover:opacity-90"
                >
                    <span className="text-purple text-xl sm:text-2xl leading-none">
                        ✦
                    </span>
                    <span className="leading-none">pathly</span>
                    <span className="text-purple leading-none">.</span>
                </Link>

                <Link
                    href={route("welcome")}
                    className="inline-flex items-center gap-1.5 font-sans text-xs sm:text-sm font-bold text-muted hover:text-charcoal transition-colors"
                >
                    <span>← Back to home</span>
                </Link>
            </div>

            {/* Main 2-Column Grid */}
            <div className="mx-auto w-full max-w-6xl my-auto py-4 sm:py-8 animate-fade-up">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
                    <div className="hidden lg:flex lg:col-span-6 xl:col-span-7 flex-col justify-center animate-fade-up">
                        {/* Playful Pill Badge */}
                        <div className="inline-flex items-center gap-2 self-start -rotate-2 rounded-full border-2 border-charcoal bg-butter px-3.5 py-1 shadow-[2px_2px_0px_#29243A]">
                            <span className="text-purple font-bold text-xs sm:text-sm">
                                ✦
                            </span>
                            <span className="font-heading text-xs sm:text-sm font-bold text-charcoal">
                                Pick Up Where You Left Off
                            </span>
                        </div>

                        {/* Main Headline */}
                        <h1 className="mt-4 sm:mt-5 font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-charcoal leading-[1.12]">
                            Your tech journey <br />
                            <span className="relative inline-block text-purple">
                                is waiting for you.
                                <svg
                                    className="absolute -bottom-2 left-0 w-full text-purple sm:-bottom-2.5"
                                    height="12"
                                    viewBox="0 0 160 12"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                    aria-hidden="true"
                                >
                                    <path
                                        d="M2 7C24 3 50 3 75 7C100 11 130 11 158 6"
                                        stroke="currentColor"
                                        strokeWidth="3.5"
                                        strokeLinecap="round"
                                    />
                                </svg>
                            </span>
                        </h1>

                        <p className="mt-3.5 max-w-lg font-sans text-sm sm:text-base leading-relaxed text-muted">
                            Log in to view your career matches, continue your
                            beginner learning roadmaps, and keep your progress
                            synced across every device.
                        </p>

                        {/* 3 Neo-Brutalist Value Cards */}
                        <div className="mt-8 space-y-3.5 max-w-lg">
                            {/* Value Card 1: Quiz Matches */}
                            <div className="flex items-start gap-3.5 rounded-2xl border-2 border-charcoal bg-white p-3.5 shadow-[3px_3px_0px_#29243A] transition-transform hover:-translate-y-0.5">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-charcoal bg-butter text-charcoal shadow-[1px_1px_0px_#29243A]">
                                    <svg
                                        className="h-5 w-5"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2.2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        aria-hidden="true"
                                    >
                                        <circle cx="12" cy="12" r="10" />
                                        <circle cx="12" cy="12" r="6" />
                                        <circle cx="12" cy="12" r="2" />
                                    </svg>
                                </div>
                                <div>
                                    <h2 className="font-heading text-sm font-bold text-charcoal">
                                        12-Question Career Interest Quiz
                                    </h2>
                                    <p className="font-sans text-xs text-muted leading-relaxed">
                                        Discover your top 3 matching tech fields
                                        in just ~3 minutes.
                                    </p>
                                </div>
                            </div>

                            {/* Value Card 2: Roadmaps */}
                            <div className="flex items-start gap-3.5 rounded-2xl border-2 border-charcoal bg-white p-3.5 shadow-[3px_3px_0px_#29243A] transition-transform hover:-translate-y-0.5">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-charcoal bg-mint text-charcoal shadow-[1px_1px_0px_#29243A]">
                                    <svg
                                        className="h-5 w-5"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2.2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        aria-hidden="true"
                                    >
                                        <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" />
                                        <line x1="9" y1="3" x2="9" y2="18" />
                                        <line x1="15" y1="6" x2="15" y2="21" />
                                    </svg>
                                </div>
                                <div>
                                    <h2 className="font-heading text-sm font-bold text-charcoal">
                                        Beginner Learning Roadmaps
                                    </h2>
                                    <p className="font-sans text-xs text-muted leading-relaxed">
                                        Bite-sized stages, practical starter
                                        projects, and accessible resources.
                                    </p>
                                </div>
                            </div>

                            {/* Value Card 3: Gamification */}
                            <div className="flex items-start gap-3.5 rounded-2xl border-2 border-charcoal bg-white p-3.5 shadow-[3px_3px_0px_#29243A] transition-transform hover:-translate-y-0.5">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-charcoal bg-lavender text-charcoal shadow-[1px_1px_0px_#29243A]">
                                    <svg
                                        className="h-5 w-5 text-purple"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2.4"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        aria-hidden="true"
                                    >
                                        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                                    </svg>
                                </div>
                                <div>
                                    <h2 className="font-heading text-sm font-bold text-charcoal">
                                        Track XP & Unlock Explorer Levels
                                    </h2>
                                    <p className="font-sans text-xs text-muted leading-relaxed">
                                        Earn XP for quizzes and roadmap
                                        activities as you find your path.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Trust Footer Note */}
                        <div className="mt-6 flex items-center gap-2 text-xs font-sans text-muted">
                            <span className="text-purple font-bold">✦</span>
                            <span>
                                100% free for students • No credit card needed •
                                Zero spam
                            </span>
                        </div>
                    </div>

                    {/* RIGHT COLUMN: The Auth Form Card */}
                    <div className="lg:col-span-6 xl:col-span-5 w-full max-w-md mx-auto animate-fade-up delay-100">
                        <div className="relative rounded-[2.25rem] border-2 border-charcoal bg-white p-6 sm:p-9 shadow-[5px_5px_0px_#29243A] sm:shadow-[7px_7px_0px_#29243A]">
                            {/* Decorative Corner Sparkle */}
                            <span
                                className="absolute -top-3.5 -right-3 text-2xl sm:text-3xl text-purple select-none pointer-events-none animate-sparkle"
                                aria-hidden="true"
                            >
                                ✦
                            </span>

                            {/* Card Header */}
                            <div className="mb-6">
                                <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-charcoal">
                                    Log In
                                </h2>
                                <p className="mt-1 font-sans text-xs sm:text-sm text-muted">
                                    Enter your details below to access your
                                    account.
                                </p>
                            </div>

                            <form onSubmit={submit} className="space-y-4">
                                {/* Rate Limiting Alert Banner */}
                                {isRateLimited && (
                                    <div
                                        role="alert"
                                        aria-live="polite"
                                        className="rounded-2xl border-2 border-charcoal bg-peach p-4 shadow-[3px_3px_0px_#29243A] animate-fade-up"
                                    >
                                        <div className="flex items-start gap-3">
                                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border-2 border-charcoal bg-white text-charcoal shadow-[1px_1px_0px_#29243A]">
                                                <svg
                                                    className="h-5 w-5 text-purple"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="2.3"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    aria-hidden="true"
                                                >
                                                    <circle
                                                        cx="12"
                                                        cy="12"
                                                        r="10"
                                                    />
                                                    <polyline points="12 6 12 12 16 14" />
                                                </svg>
                                            </div>

                                            <div className="flex-1">
                                                <h3 className="font-heading text-sm font-bold text-charcoal">
                                                    Too Many Login Attempts
                                                </h3>
                                                <p className="mt-0.5 font-sans text-xs text-charcoal/80 leading-relaxed">
                                                    Too many login attempts.
                                                    Please wait a moment before
                                                    trying again.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Email Field */}
                                <div>
                                    <label
                                        htmlFor="email"
                                        className="block font-heading text-xs font-bold uppercase tracking-wider text-charcoal mb-1"
                                    >
                                        Email Address
                                    </label>
                                    <div className="relative">
                                        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-muted">
                                            <svg
                                                className="h-4 w-4"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="2.2"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                aria-hidden="true"
                                            >
                                                <rect
                                                    width="20"
                                                    height="16"
                                                    x="2"
                                                    y="4"
                                                    rx="2"
                                                />
                                                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                                            </svg>
                                        </div>
                                        <input
                                            id="email"
                                            type="email"
                                            name="email"
                                            value={data.email}
                                            autoComplete="username"
                                            placeholder="name@example.com"
                                            onChange={(e) =>
                                                setData("email", e.target.value)
                                            }
                                            className="w-full rounded-2xl border-2 border-charcoal bg-cream pl-10 pr-4 py-2.5 font-sans text-sm text-charcoal shadow-[2px_2px_0px_#29243A] focus:outline-none focus:ring-2 focus:ring-purple focus:bg-white transition-all"
                                            required
                                        />
                                    </div>
                                    {errors.email && !isRateLimited && (
                                        <p className="mt-1 font-sans text-xs font-bold text-red-600">
                                            {errors.email}
                                        </p>
                                    )}
                                </div>

                                {/* Password Field with Eye Toggle */}
                                <div>
                                    <label
                                        htmlFor="password"
                                        className="block font-heading text-xs font-bold uppercase tracking-wider text-charcoal mb-1"
                                    >
                                        Password
                                    </label>
                                    <div className="relative">
                                        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-muted">
                                            <svg
                                                className="h-4 w-4"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="2.2"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                aria-hidden="true"
                                            >
                                                <rect
                                                    width="18"
                                                    height="11"
                                                    x="3"
                                                    y="11"
                                                    rx="2"
                                                    ry="2"
                                                />
                                                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                                            </svg>
                                        </div>
                                        <input
                                            id="password"
                                            type={
                                                showPassword
                                                    ? "text"
                                                    : "password"
                                            }
                                            name="password"
                                            value={data.password}
                                            autoComplete="current-password"
                                            placeholder="••••••••••••"
                                            onChange={(e) =>
                                                setData(
                                                    "password",
                                                    e.target.value,
                                                )
                                            }
                                            className="w-full rounded-2xl border-2 border-charcoal bg-cream pl-10 pr-11 py-2.5 font-sans text-sm text-charcoal shadow-[2px_2px_0px_#29243A] focus:outline-none focus:ring-2 focus:ring-purple focus:bg-white transition-all"
                                            required
                                        />
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setShowPassword(!showPassword)
                                            }
                                            className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-muted hover:text-charcoal cursor-pointer transition-colors"
                                            aria-label={
                                                showPassword
                                                    ? "Hide password"
                                                    : "Show password"
                                            }
                                        >
                                            {showPassword ? (
                                                <svg
                                                    className="h-4 w-4"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="2.2"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                >
                                                    <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
                                                    <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
                                                    <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
                                                    <line
                                                        x1="2"
                                                        x2="22"
                                                        y1="2"
                                                        y2="22"
                                                    />
                                                </svg>
                                            ) : (
                                                <svg
                                                    className="h-4 w-4"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="2.2"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                >
                                                    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                                                    <circle
                                                        cx="12"
                                                        cy="12"
                                                        r="3"
                                                    />
                                                </svg>
                                            )}
                                        </button>
                                    </div>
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
                                            onChange={(e) =>
                                                setData(
                                                    "remember",
                                                    e.target.checked,
                                                )
                                            }
                                            className="h-4 w-4 rounded border-2 border-charcoal text-purple focus:ring-purple cursor-pointer"
                                        />
                                        <span className="font-sans text-xs font-bold text-charcoal">
                                            Remember me
                                        </span>
                                    </label>

                                    <Link
                                        href={route("quiz")}
                                        className="font-sans text-xs font-semibold text-muted hover:text-purple transition-colors"
                                    >
                                        Take quiz as guest?
                                    </Link>
                                </div>

                                {/* Submit Button */}
                                <div className="pt-2">
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="w-full inline-flex items-center justify-center gap-2 rounded-full border-2 border-charcoal bg-purple py-3 font-heading text-sm font-bold text-white shadow-[3px_3px_0px_#29243A] hover:-translate-y-[1px] hover:shadow-[4px_4px_0px_#29243A] active:translate-y-0 active:shadow-none transition-all cursor-pointer disabled:opacity-50"
                                    >
                                        <span>
                                            {processing
                                                ? "Logging in..."
                                                : "Log In"}
                                        </span>
                                        <span className="text-base leading-none">
                                            ↗
                                        </span>
                                    </button>
                                </div>
                            </form>

                            {/* Switch to Register */}
                            <div className="mt-6 pt-5 border-t-2 border-dashed border-charcoal/15 text-center">
                                <p className="font-sans text-xs sm:text-sm text-muted">
                                    Don't have an account yet?{" "}
                                    <Link
                                        href={route("register")}
                                        className="font-bold text-purple underline underline-offset-4 hover:text-charcoal transition-colors"
                                    >
                                        Sign up for free
                                    </Link>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Simple Footer Bar */}
            <div className="mx-auto w-full max-w-6xl pt-4 text-center">
                <p className="font-sans text-xs text-muted">
                    © {new Date().getFullYear()} Pathly — Discover your path in
                    tech.
                </p>
            </div>
        </div>
    );
}
