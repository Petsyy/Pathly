<?php

namespace App\Providers;

use Carbon\CarbonImmutable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Date;
use Illuminate\Support\ServiceProvider;
use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\RateLimiter;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        Model::shouldBeStrict(! $this->app->isProduction());
        Date::use(CarbonImmutable::class);

        RateLimiter::for('register', function (Request $request) {
            return Limit::perMinute(5)->by($request->ip())->response(function (Request $request, array $headers) {
                $seconds = $headers['Retry-After'] ?? 60;

                if ($request->header('X-Inertia')) {
                    return back()->withErrors([
                        'email' => 'Too many registration attempts. Please wait '.$seconds.' seconds before trying again.',
                    ]);
                }

                return response('Too many registration attempts. Please try again in '.$seconds.' seconds.', 429, $headers);
            });
        });

        RateLimiter::for('login', function (Request $request) {
            return Limit::perMinute(15)->by($request->ip())->response(function (Request $request, array $headers) {
                $seconds = $headers['Retry-After'] ?? 60;

                if ($request->header('X-Inertia')) {
                    return back()->withErrors([
                        'email' => trans('auth.throttle', [
                            'seconds' => $seconds,
                            'minutes' => ceil($seconds / 60),
                        ]),
                    ]);
                }

                return response('Too many login attempts. Please try again in '.$seconds.' seconds.', 429, $headers);
            });
        });
    }
}
