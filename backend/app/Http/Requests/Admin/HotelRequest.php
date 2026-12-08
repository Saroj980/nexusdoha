<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;

class HotelRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $id = $this->route('hotel') ? $this->route('hotel') : null;

        return [
            'name' => 'required|string|max:255',
            'slug' => 'nullable|string|max:255|unique:hotels,slug,' . $id,
            'description' => 'nullable|string',
            'address' => 'required|string|max:255',
            'star_rating' => 'nullable|integer|min:1|max:5',
            'country_id' => 'required|exists:countries,id',
            'region_id' => 'nullable|exists:regions,id',
            'city_id' => 'nullable|exists:cities,id',
            'status' => 'boolean',
            'amenities' => 'nullable|array',
            'amenities.*' => 'exists:amenities,id',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,webp|max:2048',
            'gallery' => 'nullable|array',
            'gallery.*' => 'image|mimes:jpeg,png,jpg,webp|max:2048',
        ];
    }
}
