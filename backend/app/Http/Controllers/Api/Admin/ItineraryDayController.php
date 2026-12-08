<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\ItineraryDayRequest;
use App\Services\ItineraryDayService;
use Illuminate\Http\Request;
use App\Infrastructure\Traits\ApiResponse;

class ItineraryDayController extends Controller
{
    use ApiResponse;

    protected $service;

    public function __construct(ItineraryDayService $service)
    {
        $this->service = $service;
    }

    public function index($tourPackageId)
    {
        $days = \App\Models\ItineraryDay::where('tour_package_id', $tourPackageId)
            ->orderBy('day_number', 'asc')
            ->get();

        return $this->success($days, 'Itinerary days retrieved successfully');
    }

    public function store(ItineraryDayRequest $request, $tourPackageId)
    {
        $data = $request->validated();
        $data['tour_package_id'] = $tourPackageId;

        $day = $this->service->create($data);

        if ($request->hasFile('gallery')) {
            $this->service->uploadGallery($day->id, $request->file('gallery'), 'gallery');
        }

        $day->load('media');
        return $this->success($day, 'Itinerary day created successfully', 201);
    }

    public function update(ItineraryDayRequest $request, $tourPackageId, $id)
    {
        $data = $request->validated();
        $data['tour_package_id'] = $tourPackageId;

        $day = $this->service->update($id, $data);

        if ($request->hasFile('gallery')) {
            $this->service->uploadGallery($id, $request->file('gallery'), 'gallery');
        }

        $day->load('media');
        return $this->success($day, 'Itinerary day updated successfully');
    }

    public function destroy($tourPackageId, $id)
    {
        $this->service->delete($id);
        return $this->success(null, 'Itinerary day deleted successfully');
    }

    public function reorder(Request $request, $tourPackageId)
    {
        $request->validate([
            'ordered_ids' => 'required|array',
            'ordered_ids.*' => 'integer|exists:itinerary_days,id',
        ]);

        $this->service->reorderDays((int)$tourPackageId, $request->ordered_ids);

        $days = \App\Models\ItineraryDay::where('tour_package_id', $tourPackageId)
            ->orderBy('day_number', 'asc')
            ->get();

        return $this->success($days, 'Itinerary days reordered successfully');
    }

    public function removeGalleryImage($tourPackageId, $id, $mediaId)
    {
        $this->service->removeGalleryImage($id, $mediaId);
        return $this->success(null, 'Gallery image removed successfully');
    }
}
