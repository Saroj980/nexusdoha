<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;

class ItineraryDayRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'tour_package_id' => 'required|exists:tour_packages,id',
            'day_number' => 'required|integer|min:1',
            'sort_order' => 'nullable|integer|min:0',
            'title' => 'required|string|max:255',
            'time' => 'nullable|string|max:50',
            'description' => 'nullable|string',
            'location' => 'nullable|string|max:255',
            'meals' => 'nullable|array',
            'meals.*' => 'string|max:100',
            'accommodation' => 'nullable|string|max:255',
            'notes' => 'nullable|string',
            'gallery' => 'nullable|array',
            'gallery.*' => 'image|mimes:jpeg,png,jpg,gif,svg|max:2048',
        ];
    }
}
