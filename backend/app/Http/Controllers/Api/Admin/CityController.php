<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\CityRequest;
use App\Services\CityService;
use Illuminate\Http\Request;
use App\Infrastructure\Traits\ApiResponse;

class CityController extends Controller
{
    use ApiResponse;

    protected CityService $service;

    public function __construct(CityService $service)
    {
        $this->service = $service;
    }

    public function index(Request $request)
    {
        $searchColumns = ['name'];
        $cities = $this->service->getPaginated($request, $searchColumns, ['region.country']);

        return $this->success($cities, 'Cities retrieved successfully');
    }

    public function store(CityRequest $request)
    {
        $data = $request->validated();
        $city = $this->service->create($data);

        if ($request->hasFile('image')) {
            $this->service->uploadImage($city->id, $request->file('image'), 'images');
        }

        return $this->success($city->fresh(), 'City created successfully', 201);
    }

    public function show($id)
    {
        $city = $this->service->getById($id);
        $city->load('region.country');
        return $this->success($city, 'City retrieved successfully');
    }

    public function update(CityRequest $request, $id)
    {
        $data = $request->validated();
        $city = $this->service->update($id, $data);

        if ($request->hasFile('image')) {
            $this->service->uploadImage($id, $request->file('image'), 'images');
        }

        return $this->success($city->fresh(), 'City updated successfully');
    }

    public function destroy($id)
    {
        $this->service->delete($id);
        return $this->success(null, 'City deleted successfully');
    }

    public function toggleStatus($id)
    {
        $city = $this->service->toggleStatus($id);
        return $this->success($city, 'City status updated successfully');
    }
}
