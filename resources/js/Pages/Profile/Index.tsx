import { Head } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import ProfileIdentityCard from '@/Features/Profile/components/ProfileIdentityCard';
import LevelProgressCard from '@/Features/Gamification/components/LevelProgressCard';
import BadgesShowcaseCard from '@/Features/Gamification/components/BadgesShowcaseCard';
import ProfileCareerMatchesCard, {
    LatestQuizResult,
} from '@/Features/Profile/components/ProfileCareerMatchesCard';
import ActiveRoadmapsCard from '@/Features/Profile/components/ActiveRoadmapsCard';

interface ProfileUser {
    id: number;
    name: string;
    email: string;
    member_since: string;
    total_xp?: number;
    completed_quiz?: boolean;
}

interface ProfileProps {
    profileUser: ProfileUser;
    latestQuizResult: LatestQuizResult | null;
}

export default function Profile({ profileUser, latestQuizResult }: ProfileProps) {
    return (
        <AppLayout title="Student Profile">
            <Head title="Student Profile" />

            <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12 space-y-6">
                {/* 1. Account & Identity (Profile Concern) */}
                <div className="animate-fade-up">
                    <ProfileIdentityCard user={profileUser} />
                </div>

                {/* 2. Rank, XP & Milestones (Gamification Concern) */}
                <div className="animate-fade-up delay-100">
                    <LevelProgressCard />
                </div>

                {/* 3. Milestone Badges Showcase */}
                <div className="animate-fade-up delay-150">
                    <BadgesShowcaseCard />
                </div>

                {/* 4. Top Career Matches (Career Guidance Concern) */}
                <div className="animate-fade-up delay-200">
                    <ProfileCareerMatchesCard latestQuizResult={latestQuizResult} />
                </div>

                {/* 5. Active In-Progress Roadmaps (Roadmap Concern) */}
                <div className="animate-fade-up delay-300">
                    <ActiveRoadmapsCard />
                </div>
            </div>
        </AppLayout>
    );
}
