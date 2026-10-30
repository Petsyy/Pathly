<?php

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

test('guests cannot sync progress', function () {
    $response = $this->postJson('/sync/activity', [
        'activity_id' => 'software-development-steps-0',
        'career_id' => 'software-development',
        'action' => 'complete',
    ]);

    $response->assertUnauthorized();
});

test('authenticated user can sync activity and recalculate xp', function () {
    $user = User::factory()->create([
        'total_xp' => 0,
    ]);

    $response = $this->actingAs($user)->postJson('/sync/activity', [
        'activity_id' => 'software-development-steps-0',
        'career_id' => 'software-development',
        'action' => 'complete',
    ]);

    $response->assertOk();
    $response->assertJson([
        'total_xp' => 30,
        'completed_activities' => ['software-development-steps-0'],
    ]);

    expect($user->fresh()->total_xp)->toBe(30);

    // Uncomplete activity
    $response2 = $this->actingAs($user)->postJson('/sync/activity', [
        'activity_id' => 'software-development-steps-0',
        'career_id' => 'software-development',
        'action' => 'uncomplete',
    ]);

    $response2->assertOk();
    $response2->assertJson([
        'total_xp' => 0,
        'completed_activities' => [],
    ]);

    expect($user->fresh()->total_xp)->toBe(0);
});

test('authenticated user can sync career exploration', function () {
    $user = User::factory()->create([
        'total_xp' => 0,
        'explored_careers' => [],
    ]);

    $response = $this->actingAs($user)->postJson('/sync/explore', [
        'career_id' => 'software-development',
    ]);

    $response->assertOk();
    $response->assertJson([
        'total_xp' => 20,
        'explored_careers' => ['software-development'],
    ]);

    expect($user->fresh()->total_xp)->toBe(20);
});

test('authenticated user can sync quiz completion', function () {
    $user = User::factory()->create([
        'total_xp' => 0,
        'completed_quiz' => false,
    ]);

    $response = $this->actingAs($user)->postJson('/sync/quiz', [
        'topCareers' => ['software-development', 'ui-ux-design', 'cybersecurity'],
        'scores' => [
            ['careerId' => 'software-development', 'score' => 15, 'percentage' => 100],
        ],
        'answers' => ['q1' => 'opt-a'],
    ]);

    $response->assertOk();
    $response->assertJson([
        'total_xp' => 100,
        'completed_quiz' => true,
    ]);

    expect($user->fresh()->total_xp)->toBe(100);
    expect($user->fresh()->quizResults()->count())->toBe(1);
});

