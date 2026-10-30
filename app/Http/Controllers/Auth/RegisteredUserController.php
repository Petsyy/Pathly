<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\RegisterRequest;
use App\Models\User;
use App\Services\ProgressService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class RegisteredUserController extends Controller
{
    /**
     * Display the registration view.
     */
    public function create(): Response
    {
        return Inertia::render('Auth/Register');
    }

    /**
     * Handle an incoming registration request.
     */
    public function store(RegisterRequest $request, ProgressService $progressService): RedirectResponse
    {
        $user = User::create($request->userData());

        if ($guestProgress = $request->input('guest_progress')) {
            $progressService->mergeGuestProgress($user, $guestProgress);
        }

        Auth::login($user);

        return redirect()->intended(route('welcome'))->with('success', 'Welcome to Pathly! Your progress is now saved.');
    }
}
