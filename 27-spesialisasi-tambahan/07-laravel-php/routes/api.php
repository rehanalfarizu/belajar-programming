<?php

declare(strict_types=1);

use App\LayananController;
use Illuminate\Support\Facades\Route;

Route::get('/status/{id}', [LayananController::class, 'show'])->whereNumber('id');
Route::post('/status', [LayananController::class, 'store']);
