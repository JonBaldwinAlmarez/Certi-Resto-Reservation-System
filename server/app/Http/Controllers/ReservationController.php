<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreReservationRequest;
use App\Http\Requests\UpdateReservationRequest;
use App\Models\Reservation;
use Illuminate\Http\JsonResponse;

class ReservationController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json([
            'success' => true,
            'data' => Reservation::orderBy('date')->orderBy('time')->get(),
        ]);
    }

    public function statistics(): JsonResponse
{
    return response()->json([
        'success' => true,
        'data' => [
            'confirmed_bookings' => Reservation::where('status', 'Confirmed')->count(),
            'pending_requests' => Reservation::where('status', 'Pending')->count(),
        ],
    ]);
}

    public function store(StoreReservationRequest $request): JsonResponse
    {
        $reservation = Reservation::create($request->validated());

        return response()->json([
            'success' => true,
            'data' => $reservation,
        ], 201);
    }

    public function show(Reservation $reservation): JsonResponse
    {
        return response()->json([
            'success' => true,
            'data' => $reservation,
        ]);
    }

    public function update(UpdateReservationRequest $request, Reservation $reservation): JsonResponse
    {
        $reservation->update($request->validated());

        return response()->json([
            'success' => true,
            'data' => $reservation,
        ]);
    }

    public function destroy(Reservation $reservation): JsonResponse
    {
        $reservation->delete();

        return response()->json(['success' => true]);
    }
}
