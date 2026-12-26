<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;

class TourPackageRequest extends FormRequest
{
    public function authorize()
    {
        return true;
    }

    public function rules()
    {
        $id = $this->route('tour_package');
        $reqRule = $id ? 'sometimes|required' : 'required';

        return [
            'name' => $reqRule . '|string|max:255',
            'slug' => 'nullable|string|max:255|unique:tour_packages,slug,' . $id,
            'country_id' => $reqRule . '|exists:countries,id',
            'region_id' => $reqRule . '|exists:regions,id',
            'category_id' => $reqRule . '|exists:categories,id',
            'duration' => $reqRule . '|integer|min:1',
            'duration_type' => 'nullable|string|in:days,hours',
            'tour_type' => 'nullable|string|in:group,private,semi_private,self_guided',
            'best_time' => 'nullable|string|max:255',
            'difficulty' => 'nullable|string|in:easy,moderate,challenging',
            'languages' => 'nullable|array',
            'overview' => 'nullable|string',
            'short_description' => 'nullable|string',
            'long_description' => 'nullable|string',
            'highlights' => 'nullable|array',
            'price' => $reqRule . '|numeric|min:0',
            'child_price' => 'nullable|numeric|min:0',
            'private_tour_price' => 'nullable|numeric|min:0',
            'discount_type' => 'nullable|string|in:percent,fixed',
            'discount_value' => 'nullable|numeric|min:0',
            'currency' => 'nullable|string|max:3',
            'group_size_min' => 'nullable|integer|min:1',
            'group_size_max' => 'nullable|integer|min:1',
            'pickup_location' => 'nullable|string|max:255',
            'cancellation_policy' => 'nullable|string',
            'perfect_for' => 'nullable|array',
            'inclusions' => 'nullable|array',
            'exclusions' => 'nullable|array',
            'featured' => 'nullable|boolean',
            'status' => 'nullable|boolean',
            'visibility' => 'nullable|string|in:public,private,draft,archived',
            'map_lat' => 'nullable|numeric',
            'map_lng' => 'nullable|numeric',
            'map_route' => 'nullable|array',
            'average_rating' => 'nullable|numeric|min:0|max:5',
            'seo_title' => 'nullable|string|max:255',
            'seo_description' => 'nullable|string',
            'seo_keywords' => 'nullable|string',
            'og_image' => 'nullable|string|max:500',
            'faqs' => 'nullable|array',
            'faqs.*.question' => 'required_with:faqs|string',
            'faqs.*.answer' => 'required_with:faqs|string',
            'faqs.*.sort_order' => 'nullable|integer',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,webp|max:5120',
            'gallery' => 'nullable|array',
            'gallery.*' => 'image|mimes:jpeg,png,jpg,webp|max:5120',
        ];
    }
}
