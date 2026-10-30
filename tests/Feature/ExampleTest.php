<?php

use Inertia\Testing\AssertableInertia as Assert;

it('renders the welcome page with inertia', function () {
    $this->get('/')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('Welcome')
            ->has('auth.user')
        );
});
