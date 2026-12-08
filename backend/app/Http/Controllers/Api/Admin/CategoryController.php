<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\CategoryRequest;
use App\Services\CategoryService;
use Illuminate\Http\Request;
use App\Infrastructure\Traits\ApiResponse;

class CategoryController extends Controller
{
    use ApiResponse;

    protected CategoryService $service;

    public function __construct(CategoryService $service)
    {
        $this->service = $service;
    }

    public function index(Request $request)
    {
        $searchColumns = ['name', 'description'];
        $categories = $this->service->getPaginated($request, $searchColumns, ['parent']);

        return $this->success($categories, 'Categories retrieved successfully');
    }

    public function store(CategoryRequest $request)
    {
        $data = $request->validated();
        $category = $this->service->create($data);

        if ($request->hasFile('image')) {
            $this->service->uploadImage($category->id, $request->file('image'), 'images');
        }

        return $this->success($category->fresh(), 'Category created successfully', 201);
    }

    public function show($id)
    {
        $category = $this->service->getById($id);
        $category->load('parent');
        return $this->success($category, 'Category retrieved successfully');
    }

    public function update(CategoryRequest $request, $id)
    {
        $data = $request->validated();
        $category = $this->service->update($id, $data);

        if ($request->hasFile('image')) {
            $this->service->uploadImage($id, $request->file('image'), 'images');
        }

        return $this->success($category->fresh(), 'Category updated successfully');
    }

    public function destroy($id)
    {
        $this->service->delete($id);
        return $this->success(null, 'Category deleted successfully');
    }

    public function toggleStatus($id)
    {
        $category = $this->service->toggleStatus($id);
        return $this->success($category, 'Category status updated successfully');
    }
}
