<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\HotelRequest;
use App\Services\HotelService;
use Illuminate\Http\Request;
use App\Infrastructure\Traits\ApiResponse;

class HotelController extends Controller
{
    use ApiResponse;

    protected $service;

    public function __construct(HotelService $service)
    {
        $this->service = $service;
    }

    public function index(Request $request)
    {
        $searchColumns = ['name', 'address', 'description'];
        $hotels = $this->service->getPaginated($request, $searchColumns, ['country', 'region', 'city', 'amenities']);

        return $this->success($hotels, 'Hotels retrieved successfully');
    }

    public function store(HotelRequest $request)
    {
        $data = $request->validated();
        $data['status'] = filter_var($request->status !== null ? $request->status : true, FILTER_VALIDATE_BOOLEAN);

        $hotel = $this->service->create($data);

        if ($request->hasFile('image')) {
            $this->service->uploadImage($hotel->id, $request->file('image'), 'images');
        }

        if ($request->hasFile('gallery')) {
            $this->service->uploadGallery($hotel->id, $request->file('gallery'), 'gallery');
        }

        return $this->success($hotel->fresh(), 'Hotel created successfully', 201);
    }

    public function show($id)
    {
        $hotel = $this->service->getById($id);
        $hotel->load(['country', 'region', 'city', 'amenities', 'roomTypes']);
        return $this->success($hotel, 'Hotel retrieved successfully');
    }

    public function update(HotelRequest $request, $id)
    {
        $data = $request->validated();
        if ($request->has('status')) {
            $data['status'] = filter_var($request->status, FILTER_VALIDATE_BOOLEAN);
        }

        $hotel = $this->service->update($id, $data);

        if ($request->hasFile('image')) {
            $this->service->uploadImage($id, $request->file('image'), 'images');
        }

        if ($request->hasFile('gallery')) {
            $this->service->uploadGallery($id, $request->file('gallery'), 'gallery');
        }

        return $this->success($hotel->fresh(), 'Hotel updated successfully');
    }

    public function destroy($id)
    {
        $this->service->delete($id);
        return $this->success(null, 'Hotel deleted successfully');
    }

    public function toggleStatus($id)
    {
        $hotel = $this->service->toggleStatus($id);
        return $this->success($hotel, 'Hotel status updated successfully');
    }

    public function removeGalleryImage($id, $mediaId)
    {
        $this->service->removeGalleryImage($id, $mediaId);
        return $this->success(null, 'Gallery image removed successfully');
    }
}
