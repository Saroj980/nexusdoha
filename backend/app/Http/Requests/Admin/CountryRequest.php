<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;

class CountryRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true; // Simplified for this implementation
    }

    public function rules(): array
    {
        $id = $this->route('country') ? $this->route('country') : null;

        return [
            'name' => 'required|string|max:255|unique:countries,name,' . $id,
            'code' => 'required|string|max:10|unique:countries,code,' . $id,
            'slug' => 'nullable|string|max:255|unique:countries,slug,' . $id,
            'status' => 'boolean',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif,svg|max:2048'
        ];
    }
}
