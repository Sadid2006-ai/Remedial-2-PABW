<?php

use Illuminate\Support\Facades\Route;
use Modules\Laporan\Http\Controllers\LaporanController;

Route::middleware('auth')->group(function () {
    Route::get('laporan', [LaporanController::class, 'index']);
    Route::get('laporan/data', [LaporanController::class, 'data']);
    Route::delete('laporan/{laporan}', [LaporanController::class, 'destroy']);

    Route::middleware('role:petani')->group(function () {
        Route::post('laporan', [LaporanController::class, 'store']);
        Route::put('laporan/{laporan}', [LaporanController::class, 'update']);
    });
});