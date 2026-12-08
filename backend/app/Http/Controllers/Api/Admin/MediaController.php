<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Infrastructure\Traits\ApiResponse;
use Spatie\MediaLibrary\MediaCollections\Models\Media;

class MediaController extends Controller
{
    use ApiResponse;

    public function index(Request $request)
    {
        $perPage = $request->input('per_page', 20);
        $media = Media::latest()->paginate($perPage);
        return $this->success($media, 'Media retrieved successfully');
    }

    public function destroy($id)
    {
        $media = Media::findOrFail($id);
        $media->delete();

        return $this->success(null, 'Media deleted successfully');
    }
}
