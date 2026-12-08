<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\AmenityRequest;
use App\Services\AmenityService;
use Illuminate\Http\Request;
use App\Infrastructure\Traits\ApiResponse;

class AmenityController extends Controller
{
    use ApiResponse;

    protected $service;

    public function __construct(AmenityService $service)
    {
        $this->service = $service;
    }

    public function index(Request $request)
    {
        $searchColumns = ['name', 'slug', 'icon'];
        $amenities = $this->service->getPaginated($request, $searchColumns);

        return $this->success($amenities, 'Amenities retrieved successfully');
    }

    public function store(AmenityRequest $request)
    {
        $data = $request->validated();
        $data['status'] = filter_var($request->status !== null ? $request->status : true, FILTER_VALIDATE_BOOLEAN);

        $amenity = $this->service->create($data);

        return $this->success($amenity, 'Amenity created successfully', 201);
    }

    public function show($id)
    {
        $amenity = $this->service->getById($id);
        return $this->success($amenity, 'Amenity retrieved successfully');
    }

    public function update(AmenityRequest $request, $id)
    {
        $data = $request->validated();
        if ($request->has('status')) {
            $data['status'] = filter_var($request->status, FILTER_VALIDATE_BOOLEAN);
        }

        $amenity = $this->service->update($id, $data);

        return $this->success($amenity, 'Amenity updated successfully');
    }

    public function destroy($id)
    {
        $this->service->delete($id);
        return $this->success(null, 'Amenity deleted successfully');
    }

    public function toggleStatus($id)
    {
        $amenity = $this->service->toggleStatus($id);
        return $this->success($amenity, 'Amenity status updated successfully');
    }
}
