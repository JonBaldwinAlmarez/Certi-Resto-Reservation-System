<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateReservationRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'guest' => ['required', 'string', 'max:255'],
            'phone' => ['nullable', 'string', 'max:50'],
            'email' => ['nullable', 'email', 'max:255'],
            'date' => ['required', 'date'],
            'time' => ['required', 'string', 'max:10'],
            'party_size' => ['required', 'integer', 'min:1'],
            'status' => ['required', 'string', 'in:Confirmed,Pending,Cancelled,Completed'],
            'notes' => ['nullable', 'string', 'max:1000'],
        ];
    }
}
