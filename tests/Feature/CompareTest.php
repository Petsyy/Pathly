<?php

use Inertia\Testing\AssertableInertia as Assert;

it('renders the compare careers page with inertia', function () {
    $this->get('/compare')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('Careers/Compare')
            ->where('initialCareer1', 'software-development')
            ->where('initialCareer2', 'ui-ux-design')
        );
});

it('accepts custom career parameters on compare page', function () {
    $this->get('/compare?c1=cybersecurity&c2=cloud-and-networking')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('Careers/Compare')
            ->where('initialCareer1', 'cybersecurity')
            ->where('initialCareer2', 'cloud-and-networking')
        );
});

