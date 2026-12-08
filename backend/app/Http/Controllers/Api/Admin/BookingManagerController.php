<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use App\Mail\BookingMail;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Log;

class BookingManagerController extends Controller
{
    /**
     * Display a listing of all bookings.
     */
    public function index(Request $request)
    {
        $query = Booking::with(['tourPackage', 'user'])
            ->orderBy('created_at', 'desc');

        // Status Filter
        if ($request->has('status') && !empty($request->status)) {
            $query->where('status', $request->status);
        }

        // Search Filter (by package name, customer email, or customer name)
        if ($request->has('search') && !empty($request->search)) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('customer_name', 'like', "%{$search}%")
                  ->orWhere('customer_email', 'like', "%{$search}%")
                  ->orWhereHas('tourPackage', function ($pq) use ($search) {
                      $pq->where('name', 'like', "%{$search}%");
                  });
            });
        }

        return response()->json([
            'success' => true,
            'data' => $query->get()
        ]);
    }

    /**
     * Update the status of a booking (Confirm/Cancel).
     */
    public function updateStatus(Request $request, $id)
    {
        $validated = $request->validate([
            'status' => 'required|string|in:pending,confirmed,cancelled,completed'
        ]);

        $booking = Booking::with('tourPackage')->findOrFail($id);
        $oldStatus = $booking->status;
        
        $booking->update([
            'status' => $validated['status']
        ]);

        // Send Status Update Email to Customer (only if status has changed)
        if ($oldStatus !== $validated['status']) {
            try {
                $frontendUrl = env('FRONTEND_URL', 'http://localhost:3000');

                if ($validated['status'] === 'confirmed') {
                    // Calculate price breakdown for the invoice
                    $basePrice = (float) $booking->tourPackage->price;
                    $upgradeCost = 0;
                    if ($booking->accommodation_type === 'Premium') {
                        $upgradeCost = 100;
                    } elseif ($booking->accommodation_type === 'Luxury') {
                        $upgradeCost = 250;
                    }

                    // Send detailed approval invoice email
                    Mail::to($booking->customer_email)->send(new BookingMail(
                        'Booking Confirmed — Invoice #' . $booking->id,
                        'emails.booking_approved',
                        [
                            'bookingId' => $booking->id,
                            'customerName' => $booking->customer_name,
                            'customerEmail' => $booking->customer_email,
                            'customerPhone' => $booking->customer_phone,
                            'packageName' => $booking->tourPackage->name,
                            'packageDuration' => $booking->tourPackage->duration,
                            'bookingDate' => $booking->booking_date->format('d M Y'),
                            'accommodationType' => $booking->accommodation_type,
                            'travellersCount' => $booking->number_of_travellers,
                            'basePrice' => $basePrice,
                            'upgradeCost' => $upgradeCost,
                            'totalPrice' => $booking->total_price,
                            'specialRequests' => $booking->special_requests,
                            'dashboardUrl' => $frontendUrl . '/profile'
                        ]
                    ));
                } else {
                    // Generic status update email (cancelled, pending, completed)
                    Mail::to($booking->customer_email)->send(new BookingMail(
                        'Booking Request Updated - #' . $booking->id,
                        'emails.booking_status',
                        [
                            'bookingId' => $booking->id,
                            'customerName' => $booking->customer_name,
                            'packageName' => $booking->tourPackage->name,
                            'bookingDate' => $booking->booking_date->format('Y-m-d'),
                            'accommodationType' => $booking->accommodation_type,
                            'travellersCount' => $booking->number_of_travellers,
                            'totalPrice' => $booking->total_price,
                            'status' => $booking->status,
                            'dashboardUrl' => $frontendUrl . '/profile'
                        ]
                    ));
                }
            } catch (\Exception $e) {
                Log::error('Mail delivery failure for booking status update #' . $booking->id . ': ' . $e->getMessage());
            }
        }

        return response()->json([
            'success' => true,
            'message' => 'Booking status updated successfully!',
            'data' => $booking
        ]);
    }

    /**
     * Remove the specified booking (soft delete).
     */
    public function destroy($id)
    {
        $booking = Booking::findOrFail($id);
        $booking->delete();

        return response()->json([
            'success' => true,
            'message' => 'Booking request deleted successfully.'
        ]);
    }
}
