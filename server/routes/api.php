<?php

use App\Http\Controllers\ReservationController;
use Illuminate\Support\Facades\Route;

Route::get('reservations/statistics', [ReservationController::class, 'statistics']);
Route::apiResource('reservations', ReservationController::class);