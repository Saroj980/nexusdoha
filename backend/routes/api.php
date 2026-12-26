<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\AdminAuthController;
use App\Http\Controllers\PasswordController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\Api\PublicController;
use App\Http\Controllers\Api\BookingController;
use App\Http\Controllers\Api\Admin\BookingManagerController;
use App\Http\Controllers\Api\PublicProposalController;
use App\Http\Controllers\Api\Admin\ProposalController as AdminProposalController;

// Admin Controllers
use App\Http\Controllers\Api\Admin\TourPackageController;
use App\Http\Controllers\Api\Admin\CountryController;
use App\Http\Controllers\Api\Admin\RegionController;
use App\Http\Controllers\Api\Admin\CityController;
use App\Http\Controllers\Api\Admin\CategoryController;
use App\Http\Controllers\Api\Admin\MediaController;
use App\Http\Controllers\Api\Admin\HotelController;
use App\Http\Controllers\Api\Admin\RoomTypeController;
use App\Http\Controllers\Api\Admin\ItineraryDayController;

Route::prefix('v1')->group(function () {
    // ── Public API ──
    Route::get('/home', [PublicController::class, 'home']);
    Route::get('/categories', [PublicController::class, 'categories']);
    Route::get('/destinations', [PublicController::class, 'destinations']);
    Route::get('/packages', [PublicController::class, 'packages']);
    Route::get('/packages/{slug}', [PublicController::class, 'packageDetail']);
    Route::post('/contact', [PublicController::class, 'contactSubmit']);
    Route::post('/bookings', [BookingController::class, 'store']);
    Route::get('/settings', [PublicController::class, 'settings']);
    
    // Proposals
    Route::get('/proposals/{token}', [PublicProposalController::class, 'show']);
    Route::post('/proposals/{token}/track', [PublicProposalController::class, 'trackEvent']);
    Route::post('/proposals/{token}/approve', [PublicProposalController::class, 'approve']);
    Route::post('/proposals/{token}/request-changes', [PublicProposalController::class, 'requestChanges']);

    // ── Public Auth ──
    Route::post('/login', [AuthController::class, 'login']);
    Route::post('/forgot-password', [PasswordController::class, 'forgotPassword']);
    Route::post('/reset-password', [PasswordController::class, 'resetPassword']);

    // ── Admin Auth ──
    Route::post('/admin/login', [AdminAuthController::class, 'login']);

    // ── Protected User Profile ──
    Route::middleware('auth:api')->group(function () {
        Route::get('/me', [AuthController::class, 'me']);
        Route::post('/logout', [AuthController::class, 'logout']);
        Route::post('/change-password', [PasswordController::class, 'changePassword']);
        Route::get('/profile', [ProfileController::class, 'show']);
        Route::put('/profile', [ProfileController::class, 'update']);
        
        // Bookings
        Route::get('/bookings', [BookingController::class, 'index']);
        Route::get('/bookings/{id}', [BookingController::class, 'show']);
        Route::post('/bookings/{id}/cancel', [BookingController::class, 'cancel']);
    });

    // ── Protected Admin Control Panel ──
    Route::middleware(['auth:api', 'role:admin|super-admin'])->group(function () {
        // Master Data Management
        Route::apiResource('/admin/countries', CountryController::class);
        Route::patch('/admin/countries/{id}/toggle-status', [CountryController::class, 'toggleStatus']);

        Route::apiResource('/admin/regions', RegionController::class);
        Route::patch('/admin/regions/{id}/toggle-status', [RegionController::class, 'toggleStatus']);

        Route::apiResource('/admin/cities', CityController::class);
        Route::patch('/admin/cities/{id}/toggle-status', [CityController::class, 'toggleStatus']);

        Route::apiResource('/admin/categories', CategoryController::class);
        Route::patch('/admin/categories/{id}/toggle-status', [CategoryController::class, 'toggleStatus']);

        Route::apiResource('/admin/hotels', HotelController::class);
        Route::patch('/admin/hotels/{id}/toggle-status', [HotelController::class, 'toggleStatus']);

        Route::apiResource('/admin/room-types', RoomTypeController::class);
        Route::patch('/admin/room-types/{id}/toggle-status', [RoomTypeController::class, 'toggleStatus']);

        // Tour Packages Management
        Route::get('/admin/tour-packages/{id}/workspace', [TourPackageController::class, 'workspace']);
        Route::get('/admin/tour-packages/{id}/analytics', [TourPackageController::class, 'analytics']);
        Route::get('/admin/tour-packages/{id}/activity', [TourPackageController::class, 'activityLogs']);
        Route::patch('/admin/tour-packages/{id}/publish', [TourPackageController::class, 'publish']);
        Route::patch('/admin/tour-packages/{id}/archive', [TourPackageController::class, 'archive']);
        Route::patch('/admin/tour-packages/{id}/toggle-status', [TourPackageController::class, 'toggleStatus']);
        Route::delete('/admin/tour-packages/{id}/gallery/{mediaId}', [TourPackageController::class, 'removeGalleryImage']);
        Route::apiResource('/admin/tour-packages', TourPackageController::class);

        // Nested Itinerary Days Management
        Route::get('/admin/tour-packages/{packageId}/itinerary', [ItineraryDayController::class, 'index']);
        Route::post('/admin/tour-packages/{packageId}/itinerary', [ItineraryDayController::class, 'store']);
        Route::put('/admin/tour-packages/{packageId}/itinerary/{id}', [ItineraryDayController::class, 'update']);
        Route::delete('/admin/tour-packages/{packageId}/itinerary/{id}', [ItineraryDayController::class, 'destroy']);
        Route::patch('/admin/tour-packages/{packageId}/itinerary/reorder', [ItineraryDayController::class, 'reorder']);
        Route::delete('/admin/tour-packages/{packageId}/itinerary/{id}/gallery/{mediaId}', [ItineraryDayController::class, 'removeGalleryImage']);

        // Media Library API
        Route::apiResource('/admin/media', MediaController::class)->only(['index', 'destroy']);

        // Bookings Management
        Route::get('/admin/bookings', [BookingManagerController::class, 'index']);
        Route::patch('/admin/bookings/{id}/status', [BookingManagerController::class, 'updateStatus']);
        Route::delete('/admin/bookings/{id}', [BookingManagerController::class, 'destroy']);

        // Proposals Management
        Route::get('/admin/proposals/analytics', [AdminProposalController::class, 'analytics']);
        Route::get('/admin/proposals', [AdminProposalController::class, 'index']);
        Route::get('/admin/proposals/{id}', [AdminProposalController::class, 'show']);
        Route::patch('/admin/proposals/{id}', [AdminProposalController::class, 'update']);
        Route::post('/admin/proposals/{id}/revise', [AdminProposalController::class, 'revise']);
        Route::delete('/admin/proposals/{id}', [AdminProposalController::class, 'destroy']);

        // Settings Management
        Route::get('/admin/settings', [\App\Http\Controllers\Api\Admin\SettingController::class, 'index']);
        Route::put('/admin/settings', [\App\Http\Controllers\Api\Admin\SettingController::class, 'update']);

        // Admin-authenticated migration runner
        Route::post('/admin/system/migrate', function () {
            Artisan::call('migrate', ['--force' => true]);
            return response()->json([
                'success' => true,
                'message' => 'Migrations executed successfully.',
                'output' => trim(Artisan::output()),
            ]);
        });
    });

    // Browser-runnable migration endpoint (requires MIGRATION_KEY in .env)
    Route::get('/system/migrate', function (Request $request) {
        $expectedKey = (string) env('MIGRATION_KEY', '');
        $providedKey = (string) $request->query('key', '');

        if ($expectedKey === '' || !hash_equals($expectedKey, $providedKey)) {
            return response()->json([
                'success' => false,
                'message' => 'Forbidden: invalid or unconfigured migration key.',
            ], 403);
        }

        Artisan::call('migrate', ['--force' => true]);
        $output = trim(Artisan::output());

        if ($request->boolean('seed')) {
            Artisan::call('db:seed', ['--force' => true]);
            $output .= "\n" . trim(Artisan::output());
        }

        if ($request->boolean('clear')) {
            Artisan::call('optimize:clear');
            $output .= "\n" . trim(Artisan::output());
        }

        return response()->json([
            'success' => true,
            'message' => 'Migrations completed.',
            'output' => $output,
        ]);
    });
});
