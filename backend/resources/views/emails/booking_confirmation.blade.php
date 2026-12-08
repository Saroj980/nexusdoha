<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Booking Request Received</title>
</head>
<body style="font-family: Arial, sans-serif; background-color: #f9f9f9; padding: 20px; color: #333;">
    <div style="max-width: 600px; margin: 0 auto; background: #ffffff; padding: 30px; border-radius: 8px; box-shadow: 0 4px 10px rgba(0,0,0,0.05); border: 1px solid #eee;">
        <h2 style="color: #bf9b30; margin-bottom: 10px;">Booking Request Received</h2>
        <p style="color: #666; font-size: 14px; margin-top: 0; margin-bottom: 25px;">Reference ID: #{{ $bookingId }}</p>
        
        <p>Dear {{ $customerName }},</p>
        <p>Thank you for submitting a booking request for the tour <strong>{{ $packageName }}</strong>! We have successfully received your request and our travel specialists are verifying availability.</p>
        
        <h3 style="border-bottom: 1px solid #eee; padding-bottom: 8px; color: #111; margin-top: 25px;">Booking Details</h3>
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
                <td style="padding: 8px 0; color: #666;">Number of Travellers:</td>
                <td style="padding: 8px 0; font-weight: bold; text-align: right;">{{ $travellersCount }}</td>
            </tr>
            <tr>
                <td style="padding: 8px 0; color: #666;">Estimated Total Price:</td>
                <td style="padding: 8px 0; font-weight: bold; text-align: right; color: #bf9b30; font-size: 18px;">${{ number_format($totalPrice, 2) }}</td>
            </tr>
            @if($specialRequests)
            <tr>
                <td style="padding: 8px 0; color: #666; vertical-align: top;">Special Requests:</td>
                <td style="padding: 8px 0; text-align: right; font-style: italic;">{{ $specialRequests }}</td>
            </tr>
            @endif
        </table>

        <p>You can track the status of your booking or view full itinerary details inside your customer dashboard:</p>
        
        <p style="text-align: center; margin: 30px 0;">
            <a href="{{ $dashboardUrl }}" style="background-color: #000; color: #fff; padding: 12px 25px; border-radius: 6px; text-decoration: none; font-weight: bold; display: inline-block;">Go to Dashboard</a>
        </p>

        <p>Our team will reach out to you within 24 hours with booking confirmation details.</p>
        <p style="margin-top: 30px; border-top: 1px solid #eee; padding-top: 20px; font-size: 12px; color: #888;">
            Best regards,<br>
            <strong>Nexus Doha Team</strong><br>
            State of Qatar
        </p>
    </div>
</body>
</html>
