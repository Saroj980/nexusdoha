<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\TourProposal;
use App\Models\TourPackage;
use App\Models\ProposalAnalytic;
use Illuminate\Http\Request;
use App\Infrastructure\Traits\ApiResponse;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class ProposalController extends Controller
{
    use ApiResponse;

    public function index(Request $request)
    {
        $query = TourProposal::with(['tourPackage', 'consultant'])
            ->orderBy('id', 'desc');

        if ($request->filled('search')) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('customer_name', 'like', "%{$search}%")
                  ->orWhere('customer_email', 'like', "%{$search}%")
                  ->orWhereHas('tourPackage', function ($qp) use ($search) {
                      $qp->where('name', 'like', "%{$search}%");
                  });
            });
        }

        if ($request->filled('status')) {
            $query->where('status', $request->input('status'));
        }

        if ($request->boolean('all') || $request->input('all') === 'true') {
            $proposals = $query->get();
            $proposals->transform(function ($proposal) {
                $proposal->views_count = $proposal->analytics()->where('event_type', 'view')->count();
                $proposal->downloads_count = $proposal->analytics()->where('event_type', 'pdf_download')->count();
                return $proposal;
            });
            return $this->success($proposals, 'All proposals retrieved successfully');
        }

        $proposals = $query->paginate(100); // Higher paginate default for rich views

        // Append view and download counts to response
        $proposals->getCollection()->transform(function ($proposal) {
            $proposal->views_count = $proposal->analytics()->where('event_type', 'view')->count();
            $proposal->downloads_count = $proposal->analytics()->where('event_type', 'pdf_download')->count();
            return $proposal;
        });

        return $this->success($proposals, 'Proposals retrieved successfully');
    }

    public function show($id)
    {
        $proposal = TourProposal::with(['tourPackage.itineraryDays', 'consultant', 'analytics'])->findOrFail($id);
        
        $proposal->views_count = $proposal->analytics()->where('event_type', 'view')->count();
        $proposal->downloads_count = $proposal->analytics()->where('event_type', 'pdf_download')->count();
        $proposal->revision_history = $proposal->getRevisionHistory();

        return $this->success($proposal, 'Proposal retrieved successfully');
    }

    public function revise(Request $request, $id)
    {
        $proposal = TourProposal::findOrFail($id);
        $package = TourPackage::with('itineraryDays')->findOrFail($proposal->tour_package_id);

        try {
            DB::beginTransaction();

            // 1. Replicate package
            $newPackage = $package->replicate();
            // Append version suffix to slug if it conflicts
            $newPackage->slug = Str::slug($newPackage->name) . '-v' . ($proposal->version + 1) . '-' . Str::random(5);
            $newPackage->save();

            // Replicate itinerary days
            foreach ($package->itineraryDays as $day) {
                $newDay = $day->replicate();
                $newDay->tour_package_id = $newPackage->id;
                $newDay->save();
            }

            // Copy package media if exist
            foreach ($package->getMedia('images') as $media) {
                $media->copy($newPackage, 'images');
            }
            foreach ($package->getMedia('gallery') as $media) {
                $media->copy($newPackage, 'gallery');
            }

            // 2. Mark parent proposal as inactive
            $proposal->is_active = false;
            $proposal->save();

            // 3. Create new proposal version
            $newProposal = new TourProposal();
            $newProposal->fill([
                'tour_package_id' => $newPackage->id,
                'parent_id' => $proposal->id,
                'version' => $proposal->version + 1,
                'customer_name' => $proposal->customer_name,
                'customer_email' => $proposal->customer_email,
                'customer_phone' => $proposal->customer_phone,
                'consultant_id' => auth()->id() ?: $proposal->consultant_id,
                'valid_until' => $proposal->valid_until,
                'status' => 'draft',
                'notes' => $proposal->notes,
                'is_active' => true,
                'booking_date' => $proposal->booking_date,
                'accommodation_type' => $proposal->accommodation_type,
                'number_of_travellers' => $proposal->number_of_travellers,
            ]);
            $newProposal->save();

            DB::commit();

            return $this->success([
                'proposal' => $newProposal->load('tourPackage'),
            ], 'Proposal revised successfully. New version created.', 201);

        } catch (\Exception $e) {
            DB::rollBack();
            return $this->error('Failed to revise proposal: ' . $e->getMessage(), 500);
        }
    }

    public function update(Request $request, $id)
    {
        $proposal = TourProposal::findOrFail($id);

        $request->validate([
            'status' => 'nullable|string|max:50',
            'priority' => 'nullable|string|in:low,medium,high',
            'budget' => 'nullable|numeric|min:0',
            'destination' => 'nullable|string|max:255',
            'notes' => 'nullable|string',
            'valid_until' => 'nullable|date',
            'booking_date' => 'nullable|date',
            'accommodation_type' => 'nullable|string|max:100',
            'number_of_travellers' => 'nullable|integer|min:1',
            'consultant_id' => 'nullable|integer|exists:users,id',
        ]);

        $proposal->update($request->only([
            'status',
            'priority',
            'budget',
            'destination',
            'notes',
            'valid_until',
            'booking_date',
            'accommodation_type',
            'number_of_travellers',
            'consultant_id'
        ]));

        // Sync with linked private package price and duration/name if needed
        if ($proposal->tourPackage) {
            $packageData = [];
            if ($request->has('budget')) {
                $packageData['price'] = $request->input('budget');
            }
            if ($request->has('destination') && $request->input('destination')) {
                $packageData['name'] = "Custom Tour to " . $request->input('destination');
            }
            if (!empty($packageData)) {
                $proposal->tourPackage->update($packageData);
            }
        }

        return $this->success($proposal->load(['tourPackage', 'consultant']), 'Proposal updated successfully');
    }

    public function analytics(Request $request)
    {
        $total = TourProposal::count();
        $pendingApproval = TourProposal::whereIn('status', ['revision_requested', 'negotiation', 'planning', 'inquiry', 'draft'])->count();
        
        $viewedToday = ProposalAnalytic::where('event_type', 'view')
            ->whereDate('created_at', \Carbon\Carbon::today())
            ->count();
            
        $bookedToday = TourProposal::where('status', 'booked')
            ->whereDate('updated_at', \Carbon\Carbon::today())
            ->count();

        $bookedProposalsCount = TourProposal::where('status', 'booked')->count();
        $conversionRate = $total > 0 ? round(($bookedProposalsCount / $total) * 100, 1) : 0.0;

        // Avg proposal value (budget or package price)
        $avgValueQuery = TourProposal::select(DB::raw('COALESCE(budget, (SELECT price FROM tour_packages WHERE tour_packages.id = tour_proposals.tour_package_id)) as actual_price'));
        $avgProposalValue = DB::table(DB::raw("({$avgValueQuery->toSql()}) as sub"))
            ->mergeBindings($avgValueQuery->getQuery())
            ->avg('actual_price') ?: 0.0;

        // Most popular destination
        $destQuery = TourProposal::leftJoin('tour_packages', 'tour_proposals.tour_package_id', '=', 'tour_packages.id')
            ->leftJoin('countries', 'tour_packages.country_id', '=', 'countries.id')
            ->select(DB::raw('COALESCE(tour_proposals.destination, countries.name) as dest_name'), DB::raw('count(*) as count'))
            ->whereNotNull(DB::raw('COALESCE(tour_proposals.destination, countries.name)'))
            ->groupBy('dest_name')
            ->orderBy('count', 'desc')
            ->first();
        $popularDestination = $destQuery ? $destQuery->dest_name : 'N/A';

        // Top consultant
        $topConsultantQuery = TourProposal::where('status', 'booked')
            ->join('users', 'tour_proposals.consultant_id', '=', 'users.id')
            ->select('users.name', DB::raw('count(*) as count'))
            ->groupBy('users.name')
            ->orderBy('count', 'desc')
            ->first();
        $topConsultant = $topConsultantQuery ? $topConsultantQuery->name : 'N/A';

        // Pending follow ups: sent or viewed status
        $pendingFollowUps = TourProposal::whereIn('status', ['sent', 'viewed'])->count();

        // Upcoming travel: booked status with future booking date
        $upcomingTravel = TourProposal::where('status', 'booked')
            ->where('booking_date', '>=', \Carbon\Carbon::today())
            ->count();

        return $this->success([
            'total_bookings' => $total,
            'pending_approval' => $pendingApproval,
            'viewed_today' => $viewedToday,
            'booked_today' => $bookedToday,
            'conversion_rate' => $conversionRate,
            'average_proposal_value' => round($avgProposalValue, 2),
            'most_popular_destination' => $popularDestination,
            'top_consultant' => $topConsultant,
            'pending_follow_ups' => $pendingFollowUps,
            'upcoming_travel' => $upcomingTravel,
        ], 'Analytics retrieved successfully');
    }

    public function destroy($id)
    {
        $proposal = TourProposal::findOrFail($id);
        
        // Soft delete the proposal
        $proposal->delete();

        // Also delete linked private package
        if ($proposal->tourPackage) {
            $proposal->tourPackage->delete();
        }

        return $this->success(null, 'Proposal and linked package deleted successfully');
    }
}
