<?php

declare(strict_types=1);

use Illuminate\Foundation\Application;

require __DIR__.'/../vendor/autoload.php';

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(api: dirname(__DIR__).'/routes/api.php')
    ->withMiddleware()
    ->withExceptions()
    ->create();
