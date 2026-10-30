<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome');
})->name('welcome');

Route::get('/careers', function () {
    return Inertia::render('ExploreCareers');
})->name('careers');

Route::get('/careers/{slug}', function (string $slug) {
    return Inertia::render('CareerDetail', [
        'slug' => $slug,
    ]);
})->name('careers.show');

Route::get('/how-it-works', function () {
    return Inertia::render('HowItWorks');
})->name('how-it-works');

Route::get('/quiz', function () {
    return Inertia::render('Quiz');
})->name('quiz');

Route::get('/quiz/results', function () {
    return Inertia::render('QuizResults');
})->name('quiz.results');
