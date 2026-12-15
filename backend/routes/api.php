<?php

use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Route;

$healthCheck = static function () {
    DB::select('SELECT 1');

    return response()->json([
        'status' => 'ok',
        'service' => 'UPZ University API',
        'database' => 'connected',
        'checkedAt' => now()->toIso8601String(),
    ]);
};

Route::get('/health', $healthCheck);
Route::get('/v1/health', $healthCheck);
