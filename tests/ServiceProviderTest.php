<?php

use TailwindDatatables\Tests\TestCase;

it('service provider can be instantiated', function () {
    $provider = new \Squipix\TailwindDatatables\TailwindDatatablesServiceProvider(app());
    expect($provider)->toBeInstanceOf(\Squipix\TailwindDatatables\TailwindDatatablesServiceProvider::class);
});
