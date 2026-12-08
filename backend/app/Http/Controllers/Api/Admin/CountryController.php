<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\CountryRequest;
use App\Services\CountryService;
use Illuminate\Http\Request;
use App\Infrastructure\Traits\ApiResponse;

class CountryController extends Controller
{
    use ApiResponse;

    protected CountryService $service;

    public function __construct(CountryService $service)
    {
        $this->service = $service;
    }

    public function index(Request $request)
    {
        $searchColumns = ['name', 'code'];
        $countries = $this->service->getPaginated($request, $searchColumns);

        return $this->success($countries, 'Countries retrieved successfully');
    }

    public function store(CountryRequest $request)
    {
        $data = $request->validated();
        $country = $this->service->create($data);

        if ($request->hasFile('image')) {
            $this->service->uploadImage($country->id, $request->file('image'), 'flags');
        }

        return $this->success($country->fresh(), 'Country created successfully', 201);
    }

    public function show($id)
    {
        $country = $this->service->getById($id);
        return $this->success($country, 'Country retrieved successfully');
    }

    public function update(CountryRequest $request, $id)
    {
        $data = $request->validated();
        $country = $this->service->update($id, $data);

        if ($request->hasFile('image')) {
            $this->service->uploadImage($id, $request->file('image'), 'flags');
        }

        return $this->success($country->fresh(), 'Country updated successfully');
    }

    public function destroy($id)
    {
        $this->service->delete($id);
        return $this->success(null, 'Country deleted successfully');
    }

    public function toggleStatus($id)
    {
        $country = $this->service->toggleStatus($id);
        return $this->success($country, 'Country status updated successfully');
    }
}
