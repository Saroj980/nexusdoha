<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Spatie\MediaLibrary\HasMedia;
use Spatie\MediaLibrary\InteractsWithMedia;

class ItineraryDay extends Model implements HasMedia
{
    use HasFactory, InteractsWithMedia;

    protected $fillable = [
        'tour_package_id',
        'day_number',
        'sort_order',
        'title',
        'time',
        'description',
        'location',
        'meals',
        'accommodation',
        'notes',
    ];

    protected $casts = [
        'day_number' => 'integer',
        'sort_order' => 'integer',
        'meals' => 'array',
    ];

    protected $with = ['media'];

    protected $appends = ['gallery'];

    public function getGalleryAttribute()
    {
        return $this->getMedia('gallery')->map(function ($media) {
            return [
                'id' => $media->id,
                'url' => $media->getUrl(),
            ];
        });
    }

    public function tourPackage()
    {
        return $this->belongsTo(TourPackage::class);
    }
}
