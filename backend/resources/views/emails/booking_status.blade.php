<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Booking Status Update</title>
</head>
<body style="font-family: Arial, sans-serif; background-color: #f9f9f9; padding: 20px; color: #333;">
    <div style="max-width: 600px; margin: 0 auto; background: #ffffff; padding: 30px; border-radius: 8px; box-shadow: 0 4px 10px rgba(0,0,0,0.05); border: 1px solid #eee;">
        <h2 style="color: #bf9b30; margin-bottom: 10px;">Booking Status Update</h2>
        <p style="color: #666; font-size: 14px; margin-top: 0; margin-bottom: 25px;">Reference ID: #{{ $bookingId }}</p>
        
        <p>Dear {{ $customerName }},</p>
        <p>The status of your booking request for the tour <strong>{{ $packageName }}</strong> has been updated to:</p>
        
        <div style="text-align: center; padding: 15px; margin: 20px 0; border-radius: 6px; font-size: 18px; font-weight: bold;
            @if($status === 'confirmed')
                background-color: #f0fdf4; color: #16a34a; border: 1px solid #bbf7d0;
            @elseif($status === 'cancelled')
                background-color: #fef2f2; color: #dc2626; border: 1px solid #fecaca;
            @else
                background-color: #f7f7f7; color: #555; border: 1px solid #ddd;
            @endif
        ">
            {{ strtoupper($status) }}
        </div>

        @if($status === 'confirmed')
            <p><strong>Congratulations!</strong> Your booking request is fully confirmed. Our curators are finishing up the last details of your bespoke itinerary. You can download your confirmation details and check the daily guides inside your dashboard.</p>
        @elseif($status === 'cancelled')
            <p>We regret to inform you that your booking request could not be completed and has been cancelled. If this cancellation was unexpected or you would like to reschedule, please contact our support team immediately.</p>
        @endif

        <h3 style="border-bottom: 1px solid #eee; padding-bottom: 8px; color: #111; margin-top: 25px;">Booking Details Summary</h3>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 25px;">
            <tr>
                <td style="padding: 8px 0; color: #666;">Tour Date:</td>
                <td style="padding: 8px 0; font-weight: bold; text-align: right;">{{ $bookingDate }}</td>
            </tr>
            <tr>
                <td style="padding: 8px 0; color: #666;">Accommodation:</td>
                <td style="padding: 8px 0; font-weight: bold; text-align: right;">{{ $accommodationType }}</td>
            </tr>
            <tr>
                <td style="padding: 8px 0; color: #666;">Travellers:</td>
                <td style="padding: 8px 0; font-weight: bold; text-align: right;">{{ $travellersCount }}</td>
            </tr>
            <tr>
                <td style="padding: 8px 0; color: #666;">Total Price:</td>
                <td style="padding: 8px 0; font-weight: bold; text-align: right; color: #bf9b30; font-size: 16px;">${{ number_format($totalPrice, 2) }}</td>
            </tr>
        </table>

        <p style="text-align: center; margin: 30px 0;">
            <a href="{{ $dashboardUrl }}" style="background-color: #000; color: #fff; padding: 12px 25px; border-radius: 6px; text-decoration: none; font-weight: bold; display: inline-block;">View Booking Dashboard</a>
        </p>

        <p>If you have any questions, please do not hesitate to contact us.</p>
        <p style="margin-top: 30px; border-top: 1px solid #eee; padding-top: 20px; font-size: 12px; color: #888;">
            Best regards,<br>
            <strong>Nexus Doha Team</strong><br>
            State of Qatar
        </p>
    </div>
</body>
</html>
