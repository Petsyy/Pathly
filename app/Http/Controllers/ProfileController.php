<?php

namespace App\Http\Controllers;

use App\Http\Requests\Profile\UpdateProfileRequest;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ProfileController extends Controller
{
    /**
     * Display the student profile and progress dashboard.
     */
    public function show(Request $request): Response
    {
        $user = $request->user();

        // Load latest quiz result
        $latestQuizResult = $user->quizResults()->latest()->first();

        // Load user activities
        $activities = $user->activities()
            ->select('career_id', 'activity_id', 'activity_type', 'completed_at')
            ->get();

        return Inertia::render('Profile/Index', [
            'profileUser' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'total_xp' => (int) ($user->total_xp ?? 0),
                'completed_quiz' => (bool) ($user->completed_quiz ?? false),
                'explored_careers' => $user->explored_careers ?? [],
                'member_since' => $user->created_at?->format('F Y') ?? 'Recently',
            ],
            'latestQuizResult' => $latestQuizResult ? [
                'id' => $latestQuizResult->id,
                'top_careers' => $latestQuizResult->top_careers,
                'scores' => $latestQuizResult->scores,
                'created_at' => $latestQuizResult->created_at?->format('M d, Y') ?? '',
            ] : null,
            'completedActivities' => $activities,
        ]);
    }

    /**
     * Update the student's basic profile details.
     */
    public function update(UpdateProfileRequest $request): RedirectResponse
    {
        $request->user()->update($request->validated());

        return back()->with('success', 'Profile updated successfully!');
    }
}

