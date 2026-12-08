<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ProposalAnalytic extends Model
{
    use HasFactory;

    public $timestamps = false;

    protected $fillable = [
        'tour_proposal_id',
        'event_type',
        'ip_address',
        'user_agent',
    ];

    public function proposal()
    {
        return $this->belongsTo(TourProposal::class, 'tour_proposal_id');
    }
}
