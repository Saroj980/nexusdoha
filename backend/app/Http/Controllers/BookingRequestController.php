<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Mail;

class BookingRequestController extends Controller
{
    /**
     * Submit a booking request.
     * Auto-registers customer if their email isn't found.
     */
    public function store(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'name' => 'required|string',
            'booking_details' => 'required|array'
        ]);

        $user = User::where('email', $request->email)->first();
        $isNewCustomer = false;

        if (!$user) {
            // Automatically create customer account
            $isNewCustomer = true;
            $user = User::create([
                'name' => $request->name,
                'email' => $request->email,
                'password' => Hash::make(Str::random(12)), // Secure random password initially
            ]);

            // Assign Customer Role
            $user->assignRole('customer');

            // Generate password setup token
            $token = Str::random(60);
            DB::table('password_reset_tokens')->updateOrInsert(
                ['email' => $user->email],
                ['token' => Hash::make($token), 'created_at' => now()]
            );

            // TODO: Send Welcome Email
            // Mail::to($user)->send(new WelcomeEmail($user));

            // TODO: Send Password Setup Email
            // Mail::to($user)->send(new PasswordSetupEmail($user, $token));
        }

        // TODO: Save actual Booking model here using requested booking_details

        return $this->success([
            'user' => $user,
            'is_new_customer' => $isNewCustomer,
            'booking_status' => 'Pending'
        ], 'Booking request successfully submitted.');
    }
}
