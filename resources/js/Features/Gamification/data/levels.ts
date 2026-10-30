import { UserLevel } from '../types';

export const USER_LEVELS: UserLevel[] = [
    {
        level: 1,
        title: 'Curious Explorer',
        minXp: 0,
        maxXp: 100,
        description: 'Taking the first brave steps into discovering tech paths.',
        badgeColor: 'butter',
    },
    {
        level: 2,
        title: 'Path Finder',
        minXp: 100,
        maxXp: 250,
        description: 'Narrowing down interests and discovering matching roles.',
        badgeColor: 'lavender',
    },
    {
        level: 3,
        title: 'Tech Adventurer',
        minXp: 250,
        maxXp: 500,
        description: 'Tackling beginner learning roadmaps and starter projects.',
        badgeColor: 'mint',
    },
    {
        level: 4,
        title: 'Future Specialist',
        minXp: 500,
        maxXp: null,
        description: 'Building deep confidence in chosen tech specializations.',
        badgeColor: 'peach',
    },
];

export const XP_REWARDS = {
    COMPLETE_QUIZ: 100,
    EXPLORE_CAREER: 20,
    COMPLETE_ACTIVITY: 30,
} as const;

export function getLevelForXp(xp: number): UserLevel {
    for (let i = USER_LEVELS.length - 1; i >= 0; i--) {
        if (xp >= USER_LEVELS[i].minXp) {
            return USER_LEVELS[i];
        }
    }
    return USER_LEVELS[0];
}

export function getNextLevel(currentLevel: UserLevel): UserLevel | null {
    const nextIdx = USER_LEVELS.findIndex((l) => l.level === currentLevel.level) + 1;
    if (nextIdx < USER_LEVELS.length) {
        return USER_LEVELS[nextIdx];
    }
    return null;
}

export function calculateLevelProgress(xp: number, currentLevel: UserLevel): number {
    if (currentLevel.maxXp === null) return 100;
    const range = currentLevel.maxXp - currentLevel.minXp;
    const progressInLevel = xp - currentLevel.minXp;
    return Math.min(Math.max(Math.round((progressInLevel / range) * 100), 0), 100);
}

