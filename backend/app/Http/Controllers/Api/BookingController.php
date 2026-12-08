<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use App\Models\TourPackage;
use App\Models\User;
use App\Mail\BookingMail;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Password;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Log;

class BookingController extends Controller
{
    /**
     * Display a listing of bookings for the authenticated user.
     */
    public function index()
    {
        $user = auth('api')->user();
        if (!$user) {
            return response()->json(['success' => false, 'message' => 'Unauthorized'], 401);
        }

        $bookings = Booking::where('user_id', $user->id)
            ->with('tourPackage')
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $bookings
        ]);
    }

    /**
     * Store a newly created booking request.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'tour_package_id' => 'required|exists:tour_packages,id',
            'booking_date' => 'required|date|after_or_equal:today',
            'accommodation_type' => 'required|string|in:Standard,Premium,Luxury',
            'number_of_travellers' => 'required|integer|min:1|max:10',
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'phone' => 'nullable|string|max:50',
            'special_requests' => 'nullable|string|max:1000',
            'password' => 'nullable|string|min:8|confirmed',
            'proposal_token' => 'nullable|string',
        ]);

        $package = TourPackage::findOrFail($validated['tour_package_id']);
        
        // Calculate total price
        $basePrice = (float) $package->price;
        $upgradeCost = 0;
        if ($validated['accommodation_type'] === 'Premium') {
            $upgradeCost = 100;
        } elseif ($validated['accommodation_type'] === 'Luxury') {
            $upgradeCost = 250;
        }
        $totalPrice = ($basePrice + $upgradeCost) * $validated['number_of_travellers'];

        $user = auth('api')->user();
        $isNewUser = false;
        $accessToken = null;

        if (!$user) {
            // Check if user already exists
            $user = User::where('email', $validated['email'])->first();

            if (!$user) {
                // Auto-create account
                $isNewUser = true;
                $password = $validated['password'] ?? Str::random(10);
                
                try {
                    $user = User::create([
                        'name' => $validated['name'],
                        'email' => $validated['email'],
                        'password' => $password, // Model 'hashed' cast auto-hashes
                    ]);
                    $user->assignRole('customer');
                } catch (\Illuminate\Database\QueryException $e) {
                    // Race condition: user was created between our check and insert
                    $user = User::where('email', $validated['email'])->first();
                    $isNewUser = false;
                    if (!$user) {
                        throw $e; // Re-throw if it's a different DB error
                    }
                }
            }
            
            // Auto log in newly created/found user
            $accessToken = auth('api')->login($user);
        }

        // Check if there is an associated proposal
        $proposalId = null;
        if ($request->filled('proposal_token')) {
            $proposal = \App\Models\TourProposal::where('secure_token', $request->input('proposal_token'))
                ->where('is_active', true)
                ->first();
            if ($proposal) {
                $proposalId = $proposal->id;
                
                // Update proposal status
                $proposal->status = 'booked';
                $proposal->save();

                // Track booking completed event
                \App\Models\ProposalAnalytic::create([
                    'tour_proposal_id' => $proposal->id,
                    'event_type' => 'booking_completed',
                    'ip_address' => $request->ip(),
                    'user_agent' => $request->userAgent(),
                ]);
            }
        }

        // Create booking
        $booking = Booking::create([
            'user_id' => $user->id,
            'tour_package_id' => $package->id,
            'booking_date' => $validated['booking_date'],
            'accommodation_type' => $validated['accommodation_type'],
            'number_of_travellers' => $validated['number_of_travellers'],
            'total_price' => $totalPrice,
            'status' => 'pending',
            'customer_name' => $validated['name'],
            'customer_email' => $validated['email'],
            'customer_phone' => $validated['phone'],
            'special_requests' => $validated['special_requests'],
            'tour_proposal_id' => $proposalId,
        ]);

        // Send Email Notifications (safeguarded with try-catch)
        try {
            $frontendUrl = env('FRONTEND_URL', 'http://localhost:3000');
            
            // 1. Welcome & Setup Mail (if new user)
            if ($isNewUser) {
                $resetToken = Password::getRepository()->create($user);
                $setupUrl = $frontendUrl . '/reset-password?token=' . $resetToken . '&email=' . urlencode($user->email);
                
                Mail::to($user->email)->send(new BookingMail(
                    'Welcome to Nexus Doha - Account Created',
                    'emails.welcome',
                    [
                        'name' => $user->name,
                        'email' => $user->email,
                        'setupUrl' => $setupUrl
                    ]
                ));
            }

            // 2. Booking Confirmation Receipt to customer
            Mail::to($user->email)->send(new BookingMail(
                'Booking Request Received - #' . $booking->id,
                'emails.booking_confirmation',
                [
                    'bookingId' => $booking->id,
                    'customerName' => $booking->customer_name,
                    'packageName' => $package->name,
                    'bookingDate' => $booking->booking_date->format('Y-m-d'),
                    'accommodationType' => $booking->accommodation_type,
                    'travellersCount' => $booking->number_of_travellers,
                    'totalPrice' => $booking->total_price,
                    'specialRequests' => $booking->special_requests,
                    'dashboardUrl' => $frontendUrl . '/profile'
                ]
            ));

            // 3. Notification to Admin
            $adminEmail = env('MAIL_FROM_ADDRESS', 'admin@nexus-doha.com');
            Mail::to($adminEmail)->send(new BookingMail(
                'New Booking Request ALERT - #' . $booking->id,
                'emails.admin_notification',
                [
                    'bookingId' => $booking->id,
                    'customerName' => $booking->customer_name,
                    'customerEmail' => $booking->customer_email,
                    'customerPhone' => $booking->customer_phone,
                    'packageName' => $package->name,
                    'bookingDate' => $booking->booking_date->format('Y-m-d'),
                    'accommodationType' => $booking->accommodation_type,
                    'travellersCount' => $booking->number_of_travellers,
                    'totalPrice' => $booking->total_price,
                    'specialRequests' => $booking->special_requests,
                    'adminUrl' => $frontendUrl . '/admin/bookings'
                ]
            ));

        } catch (\Exception $e) {
            Log::error('Mail delivery failure for booking #' . $booking->id . ': ' . $e->getMessage());
        }

        return response()->json([
            'success' => true,
            'message' => 'Booking request submitted successfully!',
            'data' => $booking,
            'access_token' => $accessToken,
            'user' => $user
        ]);
    }

    /**
     * Show a single booking details for the authenticated user.
     */
    public function show($id)
    {
        $user = auth('api')->user();
        if (!$user) {
            return response()->json(['success' => false, 'message' => 'Unauthorized'], 401);
        }

        $booking = Booking::where('id', $id)
            ->where('user_id', $user->id)
            ->with('tourPackage')
            ->firstOrFail();

        return response()->json([
            'success' => true,
            'data' => $booking
        ]);
    }

    /**
     * Cancel a booking by the customer (only allowed if pending).
     */
    public function cancel($id)
    {
        $user = auth('api')->user();
        if (!$user) {
            return response()->json(['success' => false, 'message' => 'Unauthorized'], 401);
        }

        $booking = Booking::where('id', $id)
            ->where('user_id', $user->id)
            ->with('tourPackage')
            ->firstOrFail();

        if ($booking->status !== 'pending') {
            return response()->json([
                'success' => false,
                'message' => 'Only pending bookings can be cancelled.'
            ], 422);
        }

        $booking->update(['status' => 'cancelled']);

        // Send Status Change Notification to Customer
        try {
            $frontendUrl = env('FRONTEND_URL', 'http://localhost:3000');
            Mail::to($booking->customer_email)->send(new BookingMail(
                'Booking Cancelled - #' . $booking->id,
                'emails.booking_status',
                [
                    'bookingId' => $booking->id,
                    'customerName' => $booking->customer_name,
                    'packageName' => $booking->tourPackage->name,
                    'bookingDate' => $booking->booking_date->format('Y-m-d'),
                    'accommodationType' => $booking->accommodation_type,
                    'travellersCount' => $booking->number_of_travellers,
                    'totalPrice' => $booking->total_price,
                    'status' => 'cancelled',
                    'dashboardUrl' => $frontendUrl . '/profile'
                ]
            ));
        } catch (\Exception $e) {
            Log::error('Mail delivery failure for booking cancel #' . $booking->id . ': ' . $e->getMessage());
        }

        return response()->json([
            'success' => true,
            'message' => 'Booking cancelled successfully.',
            'data' => $booking
        ]);
    }
}
