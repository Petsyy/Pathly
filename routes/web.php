
<?php

use App\Http\Controllers\Auth\AuthenticatedSessionController;
use App\Http\Controllers\Auth\RegisteredUserController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\ProgressSyncController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

/*
|--------------------------------------------------------------------------
| Public Pages
|--------------------------------------------------------------------------
*/

Route::get('/', function () {
    return Inertia::render('Welcome');
})->name('welcome');

Route::get('/careers', function () {
    return Inertia::render('Careers/Explore');
})->name('careers');

Route::get('/careers/{slug}', function (string $slug) {
    return Inertia::render('Careers/Detail', [
        'slug' => $slug,
    ]);
})->name('careers.show');

Route::get('/how-it-works', function () {
    return Inertia::render('HowItWorks/Index');
})->name('how-it-works');

Route::get('/compare', function (\Illuminate\Http\Request $request) {
    return Inertia::render('Careers/Compare', [
        'initialCareer1' => $request->query('c1', 'software-development'),
        'initialCareer2' => $request->query('c2', 'ui-ux-design'),
    ]);
})->name('compare');

Route::get('/quiz', function () {
    return Inertia::render('Quiz/Index');
})->name('quiz');

Route::get('/quiz/results', function () {
    return Inertia::render('Quiz/Results');
})->name('quiz.results');

/*
|--------------------------------------------------------------------------
| Guest Routes
|--------------------------------------------------------------------------
*/

Route::middleware('guest')->group(function () {
    Route::get('/register', [RegisteredUserController::class, 'create'])
        ->name('register');

    Route::post('/register', [RegisteredUserController::class, 'store'])->middleware('throttle:register');

    Route::get('/login', [AuthenticatedSessionController::class, 'create'])
        ->name('login');

    Route::post('/login', [AuthenticatedSessionController::class, 'store'])->middleware('throttle:login');
});

/*
|--------------------------------------------------------------------------
| Authenticated Routes
|--------------------------------------------------------------------------
*/

Route::middleware('auth')->group(function () {
    // Profile
    Route::get('/profile', [ProfileController::class, 'show'])
        ->name('profile');

    Route::patch('/profile', [ProfileController::class, 'update'])
        ->name('profile.update');

    Route::post('/logout', [AuthenticatedSessionController::class, 'destroy'])
        ->name('logout');

    // Progress Synchronization
    Route::prefix('sync')->name('sync.')->group(function () {
        Route::post('/activity', [ProgressSyncController::class, 'syncActivity'])
            ->name('activity');

        Route::post('/quiz', [ProgressSyncController::class, 'syncQuiz'])
            ->name('quiz');

        Route::post('/explore', [ProgressSyncController::class, 'syncExplore'])
            ->name('explore');
    });
});
