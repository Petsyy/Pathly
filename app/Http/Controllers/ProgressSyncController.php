<?php

namespace App\Http\Controllers;

use App\Http\Requests\Progress\SyncActivityRequest;
use App\Services\ProgressService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ProgressSyncController extends Controller
{
    public function __construct(private readonly ProgressService $progressService) {}

    /**
     * Sync activity completion for authenticated user.
     */
    public function syncActivity(SyncActivityRequest $request): JsonResponse
    {
        $result = $this->progressService->syncActivity(
            $request->user(),
            $request->validated('activity_id'),
            $request->validated('career_id'),
            $request->validated('action')
        );

        return response()->json($result);
    }

    /**
     * Sync quiz completion for authenticated user.
     */
    public function syncQuiz(Request $request): JsonResponse
    {
        $user = $request->user();
        if (! $user) {
            return response()->json(['error' => 'Unauthenticated'], 401);
        }

        $validated = $request->validate([
            'topCareers' => ['required', 'array'],
            'scores' => ['required', 'array'],
            'answers' => ['nullable', 'array'],
        ]);

        $result = $this->progressService->syncQuiz(
            $user,
            $validated['topCareers'],
            $validated['scores'],
            $validated['answers'] ?? []
        );

        return response()->json($result);
    }

    /**
     * Sync career exploration for authenticated user.
     */
    public function syncExplore(Request $request): JsonResponse
    {
        $user = $request->user();
        if (! $user) {
            return response()->json(['error' => 'Unauthenticated'], 401);
        }

        $validated = $request->validate([
            'career_id' => ['required', 'string'],
        ]);

        $result = $this->progressService->syncExplore($user, $validated['career_id']);

        return response()->json($result);
    }
}
