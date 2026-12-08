<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

use App\Models\Setting;

class SettingController extends Controller
{
    /**
     * Get all settings.
     */
    public function index()
    {
        $settings = Setting::all()->pluck('value', 'key');
        return response()->json($settings);
    }

    /**
     * Update settings.
     */
    public function update(Request $request)
    {
        $request->validate([
            'contact_email' => 'required|email',
            'contact_phone' => 'required|string',
            'contact_address' => 'required|string',
            'about_us_summary' => 'required|string',
            'hero_title' => 'required|string',
            'hero_subtitle' => 'required|string',
            'hero_image' => 'required|url',
            'social_facebook' => 'nullable|string',
            'social_twitter' => 'nullable|string',
            'social_instagram' => 'nullable|string',
            'social_linkedin' => 'nullable|string',
        ]);

        foreach ($request->only([
            'contact_email', 'contact_phone', 'contact_address', 'about_us_summary',
            'hero_title', 'hero_subtitle', 'hero_image',
            'social_facebook', 'social_twitter', 'social_instagram', 'social_linkedin'
        ]) as $key => $value) {
            Setting::setValue($key, $value);
        }

        return response()->json([
            'message' => 'Settings updated successfully.',
            'settings' => Setting::all()->pluck('value', 'key')
        ]);
    }
}
