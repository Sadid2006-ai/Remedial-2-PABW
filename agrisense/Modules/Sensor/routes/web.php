<?php

use Illuminate\Support\Facades\Route;
use Modules\Sensor\Http\Controllers\SensorController;

Route::middleware('auth')->group(function () {
    Route::get('sensor', [SensorController::class, 'index']);

    Route::middleware('role:admin')->group(function () {
        Route::get('sensor/create', [SensorController::class, 'create']);
        Route::post('sensor', [SensorController::class, 'store']);
        Route::get('sensor/{sensor}/edit', [SensorController::class, 'edit']);
        Route::put('sensor/{sensor}', [SensorController::class, 'update']);
        Route::delete('sensor/{sensor}', [SensorController::class, 'destroy']);
    });
});