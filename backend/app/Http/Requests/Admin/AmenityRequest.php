<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;

class AmenityRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $id = $this->route('amenity') ? $this->route('amenity') : null;

        return [
            'name' => 'required|string|max:255',
            'slug' => 'nullable|string|max:255|unique:amenities,slug,' . $id,
            'icon' => 'nullable|string|max:255',
            'type' => 'required|string|in:hotel,room,both',
            'status' => 'boolean',
        ];
    }
}
