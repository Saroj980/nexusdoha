<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Spatie\MediaLibrary\HasMedia;
use Spatie\MediaLibrary\InteractsWithMedia;
use Illuminate\Support\Str;

class Country extends Model implements HasMedia
{
    use HasFactory, SoftDeletes, InteractsWithMedia;

    protected $fillable = [
        'name',
        'code',
        'slug',
        'status',
    ];

    protected $casts = [
        'status' => 'boolean',
    ];

    // Automatically generate slug
    protected static function boot()
    {
        parent::boot();

        static::creating(function ($country) {
            if (empty($country->slug)) {
                $country->slug = Str::slug($country->name);
            }
        });

        static::updating(function ($country) {
            if ($country->isDirty('name') && empty($country->slug)) {
                $country->slug = Str::slug($country->name);
            }
        });
    }

    public function regions()
    {
        return $this->hasMany(Region::class);
    }

    // Add an accessor for the flag image url if needed
    public function getFlagUrlAttribute()
    {
        $media = $this->getFirstMedia('flags');
        return $media ? $media->getUrl() : null;
    }

    protected $appends = ['flag_url'];
}
