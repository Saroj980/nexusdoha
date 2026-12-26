<?php

use Illuminate\Support\Facades\Route;

// Fallback media server when cPanel lacks a public_html/storage symlink.
Route::get('/storage/{path}', function (string $path) {
    $baseDir = realpath(storage_path('app/public'));
    if ($baseDir === false) {
        abort(404);
    }

    $fullPath = realpath($baseDir . DIRECTORY_SEPARATOR . $path);
    if ($fullPath === false || !str_starts_with($fullPath, $baseDir . DIRECTORY_SEPARATOR) || !is_file($fullPath)) {
        abort(404);
    }

    return response()->file($fullPath, [
        'Cache-Control' => 'public, max-age=31536000',
    ]);
})->where('path', '.*');

