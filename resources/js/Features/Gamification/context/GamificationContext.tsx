import {
    createContext,
    useContext,
    useState,
    useEffect,
    useCallback,
    useMemo,
    ReactNode,
} from "react";
import { usePage } from "@inertiajs/react";
import axios from "axios";
import { CareerId } from "@/Features/Careers/types";
import { PageProps } from "@/types";
import { GamificationState, UserLevel, XpAwardEvent } from "../types";
import {
    USER_LEVELS,
    XP_REWARDS,
    getLevelForXp,
    getNextLevel,
    calculateLevelProgress,
} from "../data/levels";

const STORAGE_KEY = "pathly_gamification_v1";

const INITIAL_STATE: GamificationState = {
    totalXp: 0,
    completedQuiz: false,
    exploredCareers: [],
    completedActivities: [],
};

interface GamificationContextValue {
    state: GamificationState;
    currentLevel: UserLevel;
    nextLevel: UserLevel | null;
    levelProgressPercentage: number;
    activeToast: XpAwardEvent | null;
    isAuthenticated: boolean;
    awardQuizCompletion: () => void;
    awardCareerExploration: (careerId: CareerId) => void;
    toggleActivity: (activityId: string, activityName?: string) => void;
    isActivityCompleted: (activityId: string) => boolean;
    clearToast: () => void;
}

const GamificationContext = createContext<GamificationContextValue | null>(
    null,
);

export function GamificationProvider({ children }: { children: ReactNode }) {
    const { auth } = usePage<PageProps>().props;
    const user = auth?.user;
    const isAuthenticated = Boolean(user);

    const [state, setState] = useState<GamificationState>(() => {
        // If logged in, prefer database user state
        if (user) {
            return {
                totalXp: user.total_xp || 0,
                completedQuiz: Boolean(user.completed_quiz),
                exploredCareers: (user.explored_careers as CareerId[]) || [],
                completedActivities: user.completed_activities || [],
            };
        }

        // Fallback to guest localStorage
        if (typeof window === "undefined") return INITIAL_STATE;
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved) {
                const parsed = JSON.parse(saved);
                return {
                    totalXp:
                        typeof parsed.totalXp === "number" ? parsed.totalXp : 0,
                    completedQuiz: Boolean(parsed.completedQuiz),
                    exploredCareers: Array.isArray(parsed.exploredCareers)
                        ? parsed.exploredCareers
                        : [],
                    completedActivities: Array.isArray(
                        parsed.completedActivities,
                    )
                        ? parsed.completedActivities
                        : [],
                };
            }
        } catch (e) {
            // Ignore
        }
        return INITIAL_STATE;
    });

    const [activeToast, setActiveToast] = useState<XpAwardEvent | null>(null);

    // Sync from server whenever auth.user changes (e.g. login/logout)
    useEffect(() => {
        if (user) {
            setState({
                totalXp: user.total_xp || 0,
                completedQuiz: Boolean(user.completed_quiz),
                exploredCareers: (user.explored_careers as CareerId[]) || [],
                completedActivities: user.completed_activities || [],
            });
        }
    }, [user?.id, user?.total_xp]);

    // Save to localStorage as well
    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        } catch (e) {
            // Ignore
        }
    }, [state]);

    // Auto-dismiss toast after 3.5s
    useEffect(() => {
        if (!activeToast) return;
        const timer = setTimeout(() => {
            setActiveToast(null);
        }, 3500);
        return () => clearTimeout(timer);
    }, [activeToast]);

    const showToast = useCallback((amount: number, reason: string) => {
        setActiveToast({
            id: `${Date.now()}-${Math.random()}`,
            amount,
            reason,
            timestamp: Date.now(),
        });
    }, []);

    const awardQuizCompletion = useCallback(() => {
        setState((prev) => {
            if (prev.completedQuiz) return prev;
            showToast(
                XP_REWARDS.COMPLETE_QUIZ,
                "Career Interest Quiz Completed!",
            );

            // If logged in, sync with database
            if (isAuthenticated) {
                try {
                    const quizResults = localStorage.getItem(
                        "pathly_quiz_results",
                    );
                    const parsed = quizResults ? JSON.parse(quizResults) : {};
                    axios
                        .post(route("sync.quiz"), {
                            topCareers: parsed.topCareers || [],
                            scores: parsed.scores || [],
                            answers: parsed.answers || {},
                        })
                        .catch(() => {});
                } catch (e) {}
            }

            return {
                ...prev,
                totalXp: prev.totalXp + XP_REWARDS.COMPLETE_QUIZ,
                completedQuiz: true,
            };
        });
    }, [showToast, isAuthenticated]);

    const awardCareerExploration = useCallback(
        (careerId: CareerId) => {
            setState((prev) => {
                if (prev.exploredCareers.includes(careerId)) return prev;
                showToast(XP_REWARDS.EXPLORE_CAREER, "New Career Explored!");

                // If logged in, sync with database
                if (isAuthenticated) {
                    axios
                        .post(route("sync.explore"), {
                            career_id: careerId,
                        })
                        .catch(() => {});
                }

                return {
                    ...prev,
                    totalXp: prev.totalXp + XP_REWARDS.EXPLORE_CAREER,
                    exploredCareers: [...prev.exploredCareers, careerId],
                };
            });
        },
        [showToast, isAuthenticated],
    );

    const toggleActivity = useCallback(
        (activityId: string, activityName?: string) => {
            setState((prev) => {
                const isCurrentlyDone =
                    prev.completedActivities.includes(activityId);
                const parts = activityId.split("-");
                const careerId = parts[0] || "unknown";

                if (isCurrentlyDone) {
                    // Unchecking: deduct XP
                    if (isAuthenticated) {
                        axios
                            .post(route("sync.activity"), {
                                activity_id: activityId,
                                career_id: careerId,
                                action: "uncomplete",
                            })
                            .catch(() => {});
                    }

                    return {
                        ...prev,
                        totalXp: Math.max(
                            0,
                            prev.totalXp - XP_REWARDS.COMPLETE_ACTIVITY,
                        ),
                        completedActivities: prev.completedActivities.filter(
                            (id) => id !== activityId,
                        ),
                    };
                } else {
                    // Checking: award XP
                    showToast(
                        XP_REWARDS.COMPLETE_ACTIVITY,
                        activityName
                            ? `Completed: ${activityName}`
                            : "Activity Completed!",
                    );

                    if (isAuthenticated) {
                        axios
                            .post(route("sync.activity"), {
                                activity_id: activityId,
                                career_id: careerId,
                                action: "complete",
                            })
                            .catch(() => {});
                    }

                    return {
                        ...prev,
                        totalXp: prev.totalXp + XP_REWARDS.COMPLETE_ACTIVITY,
                        completedActivities: [
                            ...prev.completedActivities,
                            activityId,
                        ],
                    };
                }
            });
        },
        [showToast, isAuthenticated],
    );

    const isActivityCompleted = useCallback(
        (activityId: string) => state.completedActivities.includes(activityId),
        [state.completedActivities],
    );

    const clearToast = useCallback(() => setActiveToast(null), []);

    const currentLevel = useMemo(
        () => getLevelForXp(state.totalXp),
        [state.totalXp],
    );
    const nextLevel = useMemo(() => getNextLevel(currentLevel), [currentLevel]);
    const levelProgressPercentage = useMemo(
        () => calculateLevelProgress(state.totalXp, currentLevel),
        [state.totalXp, currentLevel],
    );

    return (
        <GamificationContext.Provider
            value={{
                state,
                currentLevel,
                nextLevel,
                levelProgressPercentage,
                activeToast,
                isAuthenticated,
                awardQuizCompletion,
                awardCareerExploration,
                toggleActivity,
                isActivityCompleted,
                clearToast,
            }}
        >
            {children}
        </GamificationContext.Provider>
    );
}

export function useGamification() {
    const context = useContext(GamificationContext);
    if (!context) {
        throw new Error(
            "useGamification must be used within a GamificationProvider",
        );
    }
    return context;
}
