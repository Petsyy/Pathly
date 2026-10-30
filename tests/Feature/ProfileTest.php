<?php

use App\Models\QuizResult;
use App\Models\User;
use App\Models\UserActivity;
use Inertia\Testing\AssertableInertia as Assert;

it('redirects guests to login when visiting profile', function () {
    $this->get('/profile')
        ->assertRedirect('/login');
});

it('renders the student profile for authenticated users', function () {
    $user = User::factory()->create([
        'name' => 'Alex Developer',
        'email' => 'alex@example.com',
        'total_xp' => 120,
        'completed_quiz' => true,
        'explored_careers' => ['software-development', 'ui-ux-design'],
    ]);

    $this->actingAs($user)
        ->get('/profile')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('Profile/Index')
            ->has('profileUser')
            ->where('profileUser.name', 'Alex Developer')
            ->where('profileUser.total_xp', 120)
            ->where('profileUser.completed_quiz', true)
        );
});

it('can update the student profile name', function () {
    $user = User::factory()->create([
        'name' => 'Old Name',
    ]);

    $this->actingAs($user)
        ->patch('/profile', [
            'name' => 'New Name',
        ])
        ->assertRedirect();

    $this->assertDatabaseHas('users', [
        'id' => $user->id,
        'name' => 'New Name',
    ]);
});

it('loads latest quiz result and activities on profile', function () {
    $user = User::factory()->create();

    QuizResult::create([
        'user_id' => $user->id,
        'top_careers' => [
            ['id' => 'software-development', 'title' => 'Software Development', 'match_percentage' => 88],
        ],
        'scores' => ['software-development' => 88],
        'answers' => ['q1' => 'opt_a'],
    ]);

    UserActivity::create([
        'user_id' => $user->id,
        'career_id' => 'software-development',
        'activity_id' => 'software-development-steps-0',
        'activity_type' => 'step',
        'completed_at' => now(),
    ]);

    $this->actingAs($user)
        ->get('/profile')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('Profile/Index')
            ->has('latestQuizResult')
            ->where('latestQuizResult.top_careers.0.id', 'software-development')
            ->has('completedActivities', 1)
        );
});

