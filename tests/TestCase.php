<?php

namespace TailwindDatatables\Tests;

use Orchestra\Testbench\TestCase as OrchestraTestCase;
use TailwindDatatables\TailwindDatatablesServiceProvider;

abstract class TestCase extends OrchestraTestCase
{
    protected function getPackageProviders($app)
    {
        return [
            TailwindDatatablesServiceProvider::class,
        ];
    }
}
