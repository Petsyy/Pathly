<?php

use App\Models\User;
use App\Services\ProgressService;

beforeEach(function () {
    $this->service = new ProgressService();
});

it('calculates XP correctly according to Pathly rules', function () {
    $user = User::factory()->create([
        'total_xp' => 0,
        'completed_quiz' => true, // 100 XP
        'explored_careers' => ['software-development', 'ui-ux-design'], // 2 * 20 = 40 XP
    ]);

    // Add 2 activities: 2 * 30 = 60 XP
    $this->service->syncActivity($user, 'software-development-steps-0', 'software-development', 'complete');
    $this->service->syncActivity($user, 'software-development-steps-1', 'software-development', 'complete');

    // Expected total: 100 + 40 + 60 = 200 XP
    expect($this->service->calculateXp($user))->toBe(200);
});

it('merges guest progress cleanly without duplicates', function () {
    $user = User::factory()->create([
        'total_xp' => 20,
        'completed_quiz' => false,
        'explored_careers' => ['software-development'],
    ]);

    $guestProgress = [
        'completed_quiz' => true,
        'explored_careers' => ['software-development', 'cybersecurity', 'cloud-and-networking'],
        'completed_activities' => ['software-development-steps-0'],
        'quiz_result' => [
            'topCareers' => ['software-development', 'cybersecurity'],
            'scores' => ['software-development' => 10],
            'answers' => ['q1' => 'opt_a'],
        ],
    ];

    $this->service->mergeGuestProgress($user, $guestProgress);
    $user->refresh();

    expect($user->completed_quiz)->toBeTrue()
        ->and($user->explored_careers)->toHaveCount(3)
        ->and($user->activities)->toHaveCount(1)
        ->and($user->quizResults)->toHaveCount(1)
        ->and($user->total_xp)->toBe(100 + (3 * 20) + (1 * 30)); // 190 XP
});

