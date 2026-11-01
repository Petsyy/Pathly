import { Badge, GamificationState } from '../types';

interface BadgeDefinition {
    id: string;
    title: string;
    description: string;
    category: 'quiz' | 'exploration' | 'roadmap' | 'rank';
    color: 'lavender' | 'mint' | 'butter' | 'peach';
    iconType: 'compass' | 'search' | 'globe' | 'flag' | 'tools' | 'sparkle' | 'shield' | 'medal';
    targetValue: number;
    evaluate: (state: GamificationState) => {
        unlocked: boolean;
        currentValue: number;
        progressText: string;
    };
}

export const BADGE_DEFINITIONS: BadgeDefinition[] = [
    {
        id: 'quiz_completed',
        title: 'Path Finder',
        description: 'Completed the 12-question career discovery quiz.',
        category: 'quiz',
        color: 'butter',
        iconType: 'compass',
        targetValue: 1,
        evaluate: (state) => ({
            unlocked: state.completedQuiz,
            currentValue: state.completedQuiz ? 1 : 0,
            progressText: state.completedQuiz ? 'Quiz Completed' : '0 / 1 Quiz Taken',
        }),
    },
    {
        id: 'explore_3_careers',
        title: 'Curious Scout',
        description: 'Explored 3 different IT career specialization pages.',
        category: 'exploration',
        color: 'lavender',
        iconType: 'search',
        targetValue: 3,
        evaluate: (state) => {
            const count = state.exploredCareers.length;
            const unlocked = count >= 3;
            return {
                unlocked,
                currentValue: Math.min(count, 3),
                progressText: unlocked ? '3 / 3 Explored' : `${count} / 3 Explored`,
            };
        },
    },
    {
        id: 'explore_all_careers',
        title: 'Tech Polymath',
        description: 'Explored all 8 tech career tracks in Pathly.',
        category: 'exploration',
        color: 'mint',
        iconType: 'globe',
        targetValue: 8,
        evaluate: (state) => {
            const count = state.exploredCareers.length;
            const unlocked = count >= 8;
            return {
                unlocked,
                currentValue: Math.min(count, 8),
                progressText: unlocked ? 'All 8 Explored' : `${count} / 8 Explored`,
            };
        },
    },
    {
        id: 'first_activity',
        title: 'Roadmap Starter',
        description: 'Completed your first hands-on learning activity.',
        category: 'roadmap',
        color: 'peach',
        iconType: 'flag',
        targetValue: 1,
        evaluate: (state) => {
            const count = state.completedActivities.length;
            const unlocked = count >= 1;
            return {
                unlocked,
                currentValue: Math.min(count, 1),
                progressText: unlocked ? 'First Activity Done' : '0 / 1 Milestone Done',
            };
        },
    },
    {
        id: 'five_activities',
        title: 'Hands-On Builder',
        description: 'Completed 5 beginner learning roadmap milestones.',
        category: 'roadmap',
        color: 'butter',
        iconType: 'tools',
        targetValue: 5,
        evaluate: (state) => {
            const count = state.completedActivities.length;
            const unlocked = count >= 5;
            return {
                unlocked,
                currentValue: Math.min(count, 5),
                progressText: unlocked ? '5 / 5 Done' : `${count} / 5 Done`,
            };
        },
    },
    {
        id: 'xp_century',
        title: 'Century Club',
        description: 'Earned 100+ Total XP on your discovery journey.',
        category: 'rank',
        color: 'lavender',
        iconType: 'sparkle',
        targetValue: 100,
        evaluate: (state) => {
            const unlocked = state.totalXp >= 100;
            return {
                unlocked,
                currentValue: Math.min(state.totalXp, 100),
                progressText: unlocked ? '100+ XP Reached' : `${state.totalXp} / 100 XP`,
            };
        },
    },
    {
        id: 'rank_adventurer',
        title: 'Tech Adventurer',
        description: 'Advanced to Level 3: Tech Adventurer rank (250+ XP).',
        category: 'rank',
        color: 'mint',
        iconType: 'shield',
        targetValue: 250,
        evaluate: (state) => {
            const unlocked = state.totalXp >= 250;
            return {
                unlocked,
                currentValue: Math.min(state.totalXp, 250),
                progressText: unlocked ? 'Level 3 Achieved' : `${state.totalXp} / 250 XP`,
            };
        },
    },
    {
        id: 'rank_specialist',
        title: 'Future Specialist',
        description: 'Reached top student tier: Future Specialist rank (500+ XP).',
        category: 'rank',
        color: 'peach',
        iconType: 'medal',
        targetValue: 500,
        evaluate: (state) => {
            const unlocked = state.totalXp >= 500;
            return {
                unlocked,
                currentValue: Math.min(state.totalXp, 500),
                progressText: unlocked ? 'Top Tier Specialist' : `${state.totalXp} / 500 XP`,
            };
        },
    },
];

export function getBadges(state: GamificationState): Badge[] {
    return BADGE_DEFINITIONS.map((def) => {
        const result = def.evaluate(state);
        return {
            id: def.id,
            title: def.title,
            description: def.description,
            category: def.category,
            color: def.color,
            iconType: def.iconType,
            unlocked: result.unlocked,
            currentValue: result.currentValue,
            targetValue: def.targetValue,
            progressText: result.progressText,
        };
    });
}

export function getBadgeStats(badges: Badge[]) {
    const total = badges.length;
    const unlocked = badges.filter((b) => b.unlocked).length;
    const percentage = total > 0 ? Math.round((unlocked / total) * 100) : 0;
    return { total, unlocked, percentage };
}

