<?php

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

test('registration screen can be rendered', function () {
    $response = $this->get('/register');

    $response->assertStatus(200);
});

test('new users can register without guest progress', function () {
    $response = $this->post('/register', [
        'name' => 'Test Student',
        'email' => 'student@example.com',
        'password' => 'password123',
        'password_confirmation' => 'password123',
    ]);

    $this->assertAuthenticated();
    $response->assertRedirect(route('welcome'));

    $user = User::where('email', 'student@example.com')->first();
    expect($user)->not->toBeNull();
    expect($user->total_xp)->toBe(0);
});

test('new users can register with guest progress and migrate XP and results', function () {
    $response = $this->post('/register', [
        'name' => 'Eager Explorer',
        'email' => 'explorer@example.com',
        'password' => 'password123',
        'password_confirmation' => 'password123',
        'guest_progress' => [
            'total_xp' => 200,
            'completed_quiz' => true,
            'explored_careers' => ['software-development', 'ui-ux-design'],
            'completed_activities' => ['software-development-steps-0', 'software-development-proj-0'],
            'quiz_result' => [
                'topCareers' => ['software-development', 'mobile-development', 'ui-ux-design'],
                'scores' => [
                    ['careerId' => 'software-development', 'score' => 12, 'percentage' => 100],
                ],
                'answers' => ['q1' => 'opt-1'],
            ],
        ],
    ]);

    $this->assertAuthenticated();
    $response->assertRedirect(route('welcome'));

    $user = User::where('email', 'explorer@example.com')->first();
    expect($user)->not->toBeNull();
    expect($user->total_xp)->toBe(200);
    expect($user->completed_quiz)->toBeTrue();
    expect($user->explored_careers)->toContain('software-development');
    expect($user->activities()->count())->toBe(2);
    expect($user->quizResults()->count())->toBe(1);
});

