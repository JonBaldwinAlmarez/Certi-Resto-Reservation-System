<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Reservation extends Model
{
    use HasFactory;

    protected $fillable = [
        'guest',
        'phone',
        'email',
        'date',
        'time',
        'party_size',
        'status',
        'notes',
    ];

    protected $casts = [
        'date' => 'date',
        'party_size' => 'integer',
    ];
}
