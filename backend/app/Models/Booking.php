<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Booking extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'user_id',
        'tour_package_id',
        'booking_date',
        'accommodation_type',
        'number_of_travellers',
        'total_price',
        'status',
        'customer_name',
        'customer_email',
        'customer_phone',
        'special_requests',
    ];

    protected $casts = [
        'booking_date' => 'date',
        'number_of_travellers' => 'integer',
        'total_price' => 'decimal:2',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function tourPackage()
    {
        return $this->belongsTo(TourPackage::class);
    }
}
