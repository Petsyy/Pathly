<?php

namespace App\Services;

use App\Models\User;

class ProgressService
{
    /**
     * Compute the deterministic XP total for a user according to Pathly gamification rules:
     * - Complete career quiz: 100 XP
     * - Explore a career: 20 XP each
     * - Complete a beginner roadmap activity: 30 XP each
     */
    public function calculateXp(User $user): int
    {
        $quizXp = $user->completed_quiz ? 100 : 0;
        $exploredXp = count($user->explored_careers ?? []) * 20;
        $activitiesXp = $user->activities()->count() * 30;

        return $quizXp + $exploredXp + $activitiesXp;
    }

    /**
     * Recalculate and persist the user's total XP.
     */
    public function recalculateAndSaveXp(User $user): int
    {
        $user->total_xp = $this->calculateXp($user);
        $user->save();

        return $user->total_xp;
    }

    /**
     * Safely merge guest progress into an authenticated user account without duplicate rewards.
     */
    public function mergeGuestProgress(User $user, array $guestProgress): void
    {
        if (empty($guestProgress)) {
            return;
        }

        // 1. Merge explored careers
        if (!empty($guestProgress['explored_careers']) && is_array($guestProgress['explored_careers'])) {
            $validGuestCareers = array_filter($guestProgress['explored_careers'], 'is_string');
            $currentExplored = $user->explored_careers ?? [];
            $merged = array_values(array_unique(array_merge($currentExplored, $validGuestCareers)));
            $user->explored_careers = $merged;
        }

        // 2. Merge quiz completion status
        if (!empty($guestProgress['completed_quiz'])) {
            $user->completed_quiz = true;
        }

        // 3. Merge completed roadmap activities
        if (!empty($guestProgress['completed_activities']) && is_array($guestProgress['completed_activities'])) {
            foreach ($guestProgress['completed_activities'] as $activityId) {
                if (is_string($activityId)) {
                    $parts = explode('-', $activityId);
                    $careerId = $parts[0] ?? 'unknown';
                    $user->activities()->firstOrCreate([
                        'activity_id' => $activityId,
                    ], [
                        'career_id' => $careerId,
                        'activity_type' => str_contains($activityId, 'proj') ? 'project' : 'step',
                    ]);
                }
            }
        }

        // 4. Save guest quiz results if the user has no quiz history yet
        if ($user->quizResults()->count() === 0 && !empty($guestProgress['quiz_result']) && is_array($guestProgress['quiz_result'])) {
            $quiz = $guestProgress['quiz_result'];
            if (!empty($quiz['topCareers']) && is_array($quiz['topCareers'])) {
                $user->quizResults()->create([
                    'top_careers' => $quiz['topCareers'],
                    'scores' => $quiz['scores'] ?? [],
                    'answers' => $quiz['answers'] ?? [],
                ]);
            }
        }

        // 5. Recalculate XP based on merged records
        $calculatedXp = $this->calculateXp($user);
        $user->total_xp = max((int) ($user->total_xp ?? 0), $calculatedXp);
        $user->save();
    }

    /**
     * Complete or uncomplete a roadmap learning activity and update XP.
     */
    public function syncActivity(User $user, string $activityId, string $careerId, string $action): array
    {
        if ($action === 'complete') {
            $user->activities()->firstOrCreate([
                'activity_id' => $activityId,
            ], [
                'career_id' => $careerId,
                'activity_type' => str_contains($activityId, 'proj') ? 'project' : 'step',
            ]);
        } else {
            $user->activities()->where('activity_id', $activityId)->delete();
        }

        $this->recalculateAndSaveXp($user);

        return [
            'total_xp' => $user->total_xp,
            'completed_activities' => $user->activities()->pluck('activity_id')->all(),
        ];
    }

    /**
     * Record completed quiz result and award +100 XP.
     */
    public function syncQuiz(User $user, array $topCareers, array $scores, array $answers = []): array
    {
        $user->quizResults()->create([
            'top_careers' => $topCareers,
            'scores' => $scores,
            'answers' => $answers,
        ]);

        $user->completed_quiz = true;
        $this->recalculateAndSaveXp($user);

        return [
            'total_xp' => $user->total_xp,
            'completed_quiz' => true,
        ];
    }

    /**
     * Mark a career track as explored and award +20 XP if newly explored.
     */
    public function syncExplore(User $user, string $careerId): array
    {
        $current = $user->explored_careers ?? [];

        if (!in_array($careerId, $current, true)) {
            $current[] = $careerId;
            $user->explored_careers = array_values(array_unique($current));
            $this->recalculateAndSaveXp($user);
        }

        return [
            'total_xp' => $user->total_xp,
            'explored_careers' => $user->explored_careers,
        ];
    }
}

