<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Spatie\MediaLibrary\HasMedia;
use Spatie\MediaLibrary\InteractsWithMedia;
use Illuminate\Support\Str;

class TourPackage extends Model implements HasMedia
{
    use HasFactory, SoftDeletes, InteractsWithMedia;

    protected $fillable = [
        'name',
        'slug',
        'country_id',
        'region_id',
        'category_id',
        'duration',
        'duration_type',
        'tour_type',
        'best_time',
        'difficulty',
        'languages',
        'overview',
        'short_description',
        'long_description',
        'highlights',
        'price',
        'child_price',
        'private_tour_price',
        'discount_type',
        'discount_value',
        'currency',
        'group_size_min',
        'group_size_max',
        'pickup_location',
        'cancellation_policy',
        'perfect_for',
        'inclusions',
        'exclusions',
        'featured',
        'status',
        'visibility',
        'map_lat',
        'map_lng',
        'map_route',
        'average_rating',
        'views_count',
        'bookings_count',
        'seo_title',
        'seo_description',
        'seo_keywords',
        'og_image',
    ];

    protected $casts = [
        'duration' => 'integer',
        'price' => 'decimal:2',
        'child_price' => 'decimal:2',
        'private_tour_price' => 'decimal:2',
        'discount_value' => 'decimal:2',
        'featured' => 'boolean',
        'status' => 'boolean',
        'highlights' => 'array',
        'languages' => 'array',
        'perfect_for' => 'array',
        'inclusions' => 'array',
        'exclusions' => 'array',
        'map_route' => 'array',
        'map_lat' => 'decimal:7',
        'map_lng' => 'decimal:7',
        'average_rating' => 'decimal:2',
        'views_count' => 'integer',
        'bookings_count' => 'integer',
        'visibility' => 'string',
        'group_size_min' => 'integer',
        'group_size_max' => 'integer',
    ];

    protected $with = ['media'];

    protected static function boot()
    {
        parent::boot();

        static::creating(function ($package) {
            if (empty($package->slug)) {
                $package->slug = Str::slug($package->name);
            }
        });

        static::updating(function ($package) {
            if ($package->isDirty('name') && empty($package->slug)) {
                $package->slug = Str::slug($package->name);
            }
        });

        static::created(function ($package) {
            try {
                TourPackageActivityLog::create([
                    'tour_package_id' => $package->id,
                    'user_id' => auth()->id(),
                    'action' => 'created',
                    'description' => 'Tour package created',
                ]);
            } catch (\Throwable) {
                // Activity log table may not exist before migrations run
            }
        });
    }

    public function getThumbnailAttribute()
    {
        $media = $this->getFirstMedia('images');
        return $media ? $media->getUrl() : null;
    }

    public function getGalleryAttribute()
    {
        return $this->getMedia('gallery')->map(function ($media) {
            return [
                'id' => $media->id,
                'url' => $media->getUrl(),
                'alt' => $media->getCustomProperty('alt', ''),
            ];
        });
    }

    public function getEffectivePriceAttribute()
    {
        $price = (float) $this->price;
        if ($this->discount_type === 'percent' && $this->discount_value) {
            return round($price * (1 - ($this->discount_value / 100)), 2);
        }
        if ($this->discount_type === 'fixed' && $this->discount_value) {
            return max(0, round($price - $this->discount_value, 2));
        }
        return $price;
    }

    protected $appends = ['thumbnail', 'gallery', 'effective_price'];

    public function country()
    {
        return $this->belongsTo(Country::class);
    }

    public function region()
    {
        return $this->belongsTo(Region::class);
    }

    public function category()
    {
        return $this->belongsTo(Category::class);
    }

    public function itineraryDays()
    {
        return $this->hasMany(ItineraryDay::class)->orderBy('sort_order')->orderBy('day_number');
    }

    public function faqs()
    {
        return $this->hasMany(TourPackageFaq::class)->orderBy('sort_order');
    }

    public function activityLogs()
    {
        return $this->hasMany(TourPackageActivityLog::class)->latest();
    }

    public function analytics()
    {
        return $this->hasMany(TourPackageAnalytic::class);
    }

    public function bookings()
    {
        return $this->hasMany(Booking::class);
    }

    public function tourProposal()
    {
        return $this->hasOne(TourProposal::class);
    }

    public function scopePublicOnly($query)
    {
        return $query->where('visibility', 'public')->where('status', true);
    }

    public function logActivity(string $action, string $description, ?array $metadata = null): void
    {
        TourPackageActivityLog::create([
            'tour_package_id' => $this->id,
            'user_id' => auth()->id(),
            'action' => $action,
            'description' => $description,
            'metadata' => $metadata,
        ]);
    }

    public function trackEvent(string $eventType, ?string $ip = null, ?string $userAgent = null, ?array $metadata = null): void
    {
        TourPackageAnalytic::create([
            'tour_package_id' => $this->id,
            'event_type' => $eventType,
            'ip_address' => $ip,
            'user_agent' => $userAgent,
            'metadata' => $metadata,
        ]);

        if ($eventType === 'view') {
            $this->increment('views_count');
        }
    }
}
