<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Str;

class TourProposal extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'uuid',
        'secure_token',
        'tour_package_id',
        'parent_id',
        'version',
        'customer_name',
        'customer_email',
        'customer_phone',
        'consultant_id',
        'valid_until',
        'status',
        'notes',
        'is_active',
        'booking_date',
        'accommodation_type',
        'number_of_travellers',
        'budget',
        'priority',
        'destination',
    ];

    protected $casts = [
        'valid_until' => 'date',
        'booking_date' => 'date',
        'version' => 'integer',
        'is_active' => 'boolean',
        'number_of_travellers' => 'integer',
        'budget' => 'decimal:2',
    ];

    protected static function boot()
    {
        parent::boot();

        static::creating(function ($proposal) {
            if (empty($proposal->uuid)) {
                $proposal->uuid = (string) Str::uuid();
            }
            if (empty($proposal->secure_token)) {
                $proposal->secure_token = Str::random(40);
            }
        });
    }

    public function tourPackage()
    {
        return $this->belongsTo(TourPackage::class);
    }

    public function parentProposal()
    {
        return $this->belongsTo(TourProposal::class, 'parent_id');
    }

    public function revisions()
    {
        return $this->hasMany(TourProposal::class, 'parent_id');
    }

    public function consultant()
    {
        return $this->belongsTo(User::class, 'consultant_id');
    }

    public function analytics()
    {
        return $this->hasMany(ProposalAnalytic::class);
    }

    public function bookings()
    {
        return $this->hasMany(Booking::class);
    }

    public function getRevisionHistory()
    {
        $root = $this;
        while ($root->parent_id !== null) {
            $parent = self::find($root->parent_id);
            if (!$parent) {
                break;
            }
            $root = $parent;
        }

        $allVersions = [];
        $this->collectDescendants($root, $allVersions);

        usort($allVersions, function($a, $b) {
            return $a['version'] <=> $b['version'];
        });

        return $allVersions;
    }

    private function collectDescendants($node, &$allVersions)
    {
        $allVersions[] = [
            'id' => $node->id,
            'version' => $node->version,
            'status' => $node->status,
            'is_active' => $node->is_active,
            'created_at' => $node->created_at,
            'secure_token' => $node->secure_token,
            'notes' => $node->notes,
        ];

        $children = self::where('parent_id', $node->id)->get();
        foreach ($children as $child) {
            $this->collectDescendants($child, $allVersions);
        }
    }
}
