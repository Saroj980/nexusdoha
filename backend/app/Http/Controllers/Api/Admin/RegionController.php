<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\RegionRequest;
use App\Services\RegionService;
use Illuminate\Http\Request;
use App\Infrastructure\Traits\ApiResponse;

class RegionController extends Controller
{
    use ApiResponse;

    protected RegionService $service;

    public function __construct(RegionService $service)
    {
        $this->service = $service;
    }

    public function index(Request $request)
    {
        $searchColumns = ['name'];
        $regions = $this->service->getPaginated($request, $searchColumns, ['country']);

        return $this->success($regions, 'Regions retrieved successfully');
    }

    public function store(RegionRequest $request)
    {
        $data = $request->validated();
        $region = $this->service->create($data);

        if ($request->hasFile('image')) {
            $this->service->uploadImage($region->id, $request->file('image'), 'images');
        }

        return $this->success($region->fresh(), 'Region created successfully', 201);
    }

    public function show($id)
    {
        $region = $this->service->getById($id);
        $region->load('country');
        return $this->success($region, 'Region retrieved successfully');
    }

    public function update(RegionRequest $request, $id)
    {
        $data = $request->validated();
        $region = $this->service->update($id, $data);

        if ($request->hasFile('image')) {
            $this->service->uploadImage($id, $request->file('image'), 'images');
        }

        return $this->success($region->fresh(), 'Region updated successfully');
    }

    public function destroy($id)
    {
        $this->service->delete($id);
        return $this->success(null, 'Region deleted successfully');
    }

    public function toggleStatus($id)
    {
        $region = $this->service->toggleStatus($id);
        return $this->success($region, 'Region status updated successfully');
    }
}
