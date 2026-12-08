<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\TourPackageRequest;
use App\Services\TourPackageService;
use Illuminate\Http\Request;
use App\Infrastructure\Traits\ApiResponse;

class TourPackageController extends Controller
{
    use ApiResponse;

    protected $service;

    public function __construct(TourPackageService $service)
    {
        $this->service = $service;
    }

    public function index(Request $request)
    {
        $searchColumns = ['name', 'overview', 'seo_title'];
        $packages = $this->service->getPaginated($request, $searchColumns, ['country', 'region', 'category']);

        return $this->success($packages, 'Tour packages retrieved successfully');
    }

    public function store(TourPackageRequest $request)
    {
        $data = $request->validated();

        $data['featured'] = $request->boolean('featured');
        $data['status'] = $request->has('status') ? $request->boolean('status') : true;

        $package = $this->service->create($data);

        // Create proposal metadata if package is private
        if ($request->input('visibility') === 'private') {
            $request->validate([
                'customer_name' => 'required|string|max:255',
                'customer_email' => 'required|email|max:255',
                'customer_phone' => 'nullable|string|max:255',
                'valid_until' => 'nullable|date',
                'notes' => 'nullable|string',
                'booking_date' => 'nullable|date',
                'accommodation_type' => 'nullable|string|in:Standard,Premium,Luxury',
                'number_of_travellers' => 'nullable|integer|min:1|max:10',
                'budget' => 'nullable|numeric|min:0',
                'priority' => 'nullable|string|in:low,medium,high',
                'destination' => 'nullable|string|max:255',
            ]);

            \App\Models\TourProposal::create([
                'tour_package_id' => $package->id,
                'customer_name' => $request->input('customer_name'),
                'customer_email' => $request->input('customer_email'),
                'customer_phone' => $request->input('customer_phone'),
                'valid_until' => $request->input('valid_until'),
                'notes' => $request->input('notes'),
                'consultant_id' => auth()->id(),
                'status' => 'draft',
                'booking_date' => $request->input('booking_date'),
                'accommodation_type' => $request->input('accommodation_type', 'Standard'),
                'number_of_travellers' => $request->input('number_of_travellers', 1),
                'budget' => $request->input('budget'),
                'priority' => $request->input('priority', 'medium'),
                'destination' => $request->input('destination'),
            ]);
        }

        if ($request->hasFile('image')) {
            $this->service->uploadImage($package->id, $request->file('image'), 'images');
        }

        if ($request->hasFile('gallery')) {
            $this->service->uploadGallery($package->id, $request->file('gallery'), 'gallery');
        }

        $package->load(['country', 'region', 'category', 'tourProposal']);
        return $this->success($package, 'Tour package created successfully', 201);
    }

    public function show($id)
    {
        $package = $this->service->getWorkspace($id);
        return $this->success($package, 'Tour package retrieved successfully');
    }

    public function workspace($id)
    {
        $package = $this->service->getWorkspace($id);
        return $this->success($package, 'Tour package workspace loaded');
    }

    public function analytics($id)
    {
        return $this->success($this->service->getAnalytics($id), 'Analytics retrieved');
    }

    public function activityLogs($id)
    {
        $package = $this->service->getById($id);
        $logs = $package->activityLogs()->with('user')->latest()->limit(50)->get();
        return $this->success($logs, 'Activity logs retrieved');
    }

    public function publish($id)
    {
        $package = $this->service->publish($id);
        return $this->success($package, 'Tour package published');
    }

    public function archive($id)
    {
        $package = $this->service->archive($id);
        return $this->success($package, 'Tour package archived');
    }

    public function update(TourPackageRequest $request, $id)
    {
        $data = $request->validated();

        if ($request->has('featured')) {
            $data['featured'] = $request->boolean('featured');
        }
        if ($request->has('status')) {
            $data['status'] = $request->boolean('status');
        }

        $package = $this->service->update($id, $data);

        // Sync proposal metadata if package is private
        if ($package->visibility === 'private') {
            $request->validate([
                'customer_name' => 'required|string|max:255',
                'customer_email' => 'required|email|max:255',
                'customer_phone' => 'nullable|string|max:255',
                'valid_until' => 'nullable|date',
                'notes' => 'nullable|string',
                'proposal_status' => 'nullable|string',
                'booking_date' => 'nullable|date',
                'accommodation_type' => 'nullable|string|in:Standard,Premium,Luxury',
                'number_of_travellers' => 'nullable|integer|min:1|max:10',
                'budget' => 'nullable|numeric|min:0',
                'priority' => 'nullable|string|in:low,medium,high',
                'destination' => 'nullable|string|max:255',
            ]);

            $proposal = \App\Models\TourProposal::where('tour_package_id', $package->id)->first();
            if ($proposal) {
                $proposal->update([
                    'customer_name' => $request->input('customer_name'),
                    'customer_email' => $request->input('customer_email'),
                    'customer_phone' => $request->input('customer_phone'),
                    'valid_until' => $request->input('valid_until'),
                    'notes' => $request->input('notes'),
                    'status' => $request->input('proposal_status', $proposal->status),
                    'booking_date' => $request->input('booking_date'),
                    'accommodation_type' => $request->input('accommodation_type', 'Standard'),
                    'number_of_travellers' => $request->input('number_of_travellers', 1),
                    'budget' => $request->input('budget'),
                    'priority' => $request->input('priority', $proposal->priority),
                    'destination' => $request->input('destination'),
                ]);
            } else {
                \App\Models\TourProposal::create([
                    'tour_package_id' => $package->id,
                    'customer_name' => $request->input('customer_name'),
                    'customer_email' => $request->input('customer_email'),
                    'customer_phone' => $request->input('customer_phone'),
                    'valid_until' => $request->input('valid_until'),
                    'notes' => $request->input('notes'),
                    'consultant_id' => auth()->id(),
                    'status' => 'draft',
                    'booking_date' => $request->input('booking_date'),
                    'accommodation_type' => $request->input('accommodation_type', 'Standard'),
                    'number_of_travellers' => $request->input('number_of_travellers', 1),
                    'budget' => $request->input('budget'),
                    'priority' => $request->input('priority', 'medium'),
                    'destination' => $request->input('destination'),
                ]);
            }
        }

        if ($request->hasFile('image')) {
            $this->service->uploadImage($id, $request->file('image'), 'images');
        }

        if ($request->hasFile('gallery')) {
            $this->service->uploadGallery($id, $request->file('gallery'), 'gallery');
        }

        $package->load(['country', 'region', 'category', 'tourProposal']);
        return $this->success($package, 'Tour package updated successfully');
    }

    public function destroy($id)
    {
        $this->service->delete($id);
        return $this->success(null, 'Tour package deleted successfully');
    }

    public function toggleStatus($id)
    {
        $package = $this->service->toggleStatus($id);
        return $this->success($package, 'Tour package status updated successfully');
    }

    public function removeGalleryImage($id, $mediaId)
    {
        $this->service->removeGalleryImage($id, $mediaId);
        return $this->success(null, 'Gallery image removed successfully');
    }
}
