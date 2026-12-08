<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\TourProposal;
use App\Models\ProposalAnalytic;
use Illuminate\Http\Request;
use App\Infrastructure\Traits\ApiResponse;
use Carbon\Carbon;

class PublicProposalController extends Controller
{
    use ApiResponse;

    public function show(Request $request, $token)
    {
        $proposal = TourProposal::where('secure_token', $token)
            ->where('is_active', true)
            ->with(['tourPackage.category', 'tourPackage.region', 'tourPackage.country', 'tourPackage.itineraryDays', 'consultant'])
            ->first();

        if (!$proposal) {
            return $this->error('Proposal not found or has been replaced by a newer version', 404);
        }

        // Check if the proposal has expired
        if ($proposal->valid_until && Carbon::parse($proposal->valid_until)->isPast()) {
            if ($proposal->status !== 'expired') {
                $proposal->status = 'expired';
                $proposal->save();
            }
        }

        // Log opened/view analytic event
        ProposalAnalytic::create([
            'tour_proposal_id' => $proposal->id,
            'event_type' => 'view',
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
        ]);

        // If viewed for the first time, track opened
        $viewCount = $proposal->analytics()->where('event_type', 'view')->count();
        if ($viewCount === 1) {
            ProposalAnalytic::create([
                'tour_proposal_id' => $proposal->id,
                'event_type' => 'opened',
                'ip_address' => $request->ip(),
                'user_agent' => $request->userAgent(),
            ]);
        }

        // Update status from draft to viewed when opened
        if ($proposal->status === 'draft' || $proposal->status === 'sent') {
            $proposal->status = 'viewed';
            $proposal->save();
        }

        $proposal->revision_history = $proposal->getRevisionHistory();

        return $this->success($proposal, 'Proposal retrieved successfully');
    }

    public function trackEvent(Request $request, $token)
    {
        $request->validate([
            'event_type' => 'required|string|in:pdf_download,booking_started,booking_completed,whatsapp_shared,email_sent,link_generated,time_spent'
        ]);

        $proposal = TourProposal::where('secure_token', $token)
            ->where('is_active', true)
            ->first();

        if (!$proposal) {
            return $this->error('Proposal not found', 404);
        }

        ProposalAnalytic::create([
            'tour_proposal_id' => $proposal->id,
            'event_type' => $request->event_type,
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
        ]);

        // If the event is booking_completed, we update status to booked
        if ($request->event_type === 'booking_completed') {
            $proposal->status = 'booked';
            $proposal->save();
        }

        return $this->success(null, 'Event tracked successfully');
    }

    public function approve(Request $request, $token)
    {
        $proposal = TourProposal::where('secure_token', $token)
            ->where('is_active', true)
            ->first();

        if (!$proposal) {
            return $this->error('Proposal not found', 404);
        }

        $proposal->status = 'approved';
        $proposal->save();

        ProposalAnalytic::create([
            'tour_proposal_id' => $proposal->id,
            'event_type' => 'approved',
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
        ]);

        return $this->success($proposal, 'Proposal approved successfully');
    }

    public function requestChanges(Request $request, $token)
    {
        $proposal = TourProposal::where('secure_token', $token)
            ->where('is_active', true)
            ->first();

        if (!$proposal) {
            return $this->error('Proposal not found', 404);
        }

        $request->validate([
            'notes' => 'required|string|max:1000'
        ]);

        $proposal->status = 'revision_requested';
        $currentNotes = $proposal->notes;
        $proposal->notes = $currentNotes . "\n\n[Customer Revision Request - " . now()->toDateTimeString() . "]:\n" . $request->notes;
        $proposal->save();

        ProposalAnalytic::create([
            'tour_proposal_id' => $proposal->id,
            'event_type' => 'revision_requested',
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
        ]);

        return $this->success($proposal, 'Revision request submitted successfully');
    }
}
