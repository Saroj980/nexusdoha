<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\RoomTypeRequest;
use App\Services\RoomTypeService;
use Illuminate\Http\Request;
use App\Infrastructure\Traits\ApiResponse;

class RoomTypeController extends Controller
{
    use ApiResponse;

    protected $service;

    public function __construct(RoomTypeService $service)
    {
        $this->service = $service;
    }

    public function index($hotelId, Request $request)
    {
        $request->merge(['hotel_id' => $hotelId]);
        $searchColumns = ['name', 'description'];
        $roomTypes = $this->service->getPaginated($request, $searchColumns, ['amenities']);

        return $this->success($roomTypes, 'Room types retrieved successfully');
    }

    public function store(RoomTypeRequest $request, $hotelId)
    {
        $data = $request->validated();
        $data['hotel_id'] = $hotelId;
        $data['status'] = filter_var($request->status !== null ? $request->status : true, FILTER_VALIDATE_BOOLEAN);

        $roomType = $this->service->create($data);

        if ($request->hasFile('image')) {
            $this->service->uploadImage($roomType->id, $request->file('image'), 'images');
        }

        if ($request->hasFile('gallery')) {
            $this->service->uploadGallery($roomType->id, $request->file('gallery'), 'gallery');
        }

        return $this->success($roomType->fresh(), 'Room type created successfully', 201);
    }

    public function show($hotelId, $id)
    {
        $roomType = $this->service->getById($id);
        $roomType->load(['hotel', 'amenities']);
        return $this->success($roomType, 'Room type retrieved successfully');
    }

    public function update(RoomTypeRequest $request, $hotelId, $id)
    {
        $data = $request->validated();
        $data['hotel_id'] = $hotelId;
        if ($request->has('status')) {
            $data['status'] = filter_var($request->status, FILTER_VALIDATE_BOOLEAN);
        }

        $roomType = $this->service->update($id, $data);

        if ($request->hasFile('image')) {
            $this->service->uploadImage($id, $request->file('image'), 'images');
        }

        if ($request->hasFile('gallery')) {
            $this->service->uploadGallery($id, $request->file('gallery'), 'gallery');
        }

        return $this->success($roomType->fresh(), 'Room type updated successfully');
    }

    public function destroy($hotelId, $id)
    {
        $this->service->delete($id);
        return $this->success(null, 'Room type deleted successfully');
    }

    public function toggleStatus($hotelId, $id)
    {
        $roomType = $this->service->toggleStatus($id);
        return $this->success($roomType, 'Room type status updated successfully');
    }

    public function removeGalleryImage($hotelId, $id, $mediaId)
    {
        $this->service->removeGalleryImage($id, $mediaId);
        return $this->success(null, 'Gallery image removed successfully');
    }
}
