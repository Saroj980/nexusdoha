<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>New Booking Request Alert</title>
</head>
<body style="font-family: Arial, sans-serif; background-color: #f9f9f9; padding: 20px; color: #333;">
    <div style="max-width: 600px; margin: 0 auto; background: #ffffff; padding: 30px; border-radius: 8px; box-shadow: 0 4px 10px rgba(0,0,0,0.05); border: 1px solid #eee;">
        <h2 style="color: #bf9b30; margin-bottom: 5px;">New Booking Request Received</h2>
        <p style="color: #ea580c; font-weight: bold; margin-top: 0; margin-bottom: 25px;">Attention: Action Required</p>
        
        <p>A new booking request #{{ $bookingId }} has been submitted on the Nexus Doha portal.</p>
        
        <h3 style="border-bottom: 1px solid #eee; padding-bottom: 8px; color: #111; margin-top: 25px;">Client Information</h3>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
            <tr>
                <td style="padding: 8px 0; color: #666; width: 40%;">Name:</td>
                <td style="padding: 8px 0; font-weight: bold;">{{ $customerName }}</td>
            </tr>
            <tr>
                <td style="padding: 8px 0; color: #666;">Email:</td>
                <td style="padding: 8px 0; font-weight: bold;">{{ $customerEmail }}</td>
            </tr>
            <tr>
                <td style="padding: 8px 0; color: #666;">Phone:</td>
                <td style="padding: 8px 0; font-weight: bold;">{{ $customerPhone ?? 'N/A' }}</td>
            </tr>
        </table>

        <h3 style="border-bottom: 1px solid #eee; padding-bottom: 8px; color: #111; margin-top: 25px;">Booking Details</h3>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 25px;">
            <tr>
                <td style="padding: 8px 0; color: #666; width: 40%;">Tour Package:</td>
                <td style="padding: 8px 0; font-weight: bold;">{{ $packageName }}</td>
            </tr>
            <tr>
                <td style="padding: 8px 0; color: #666;">Tour Date:</td>
                <td style="padding: 8px 0; font-weight: bold;">{{ $bookingDate }}</td>
            </tr>
            <tr>
                <td style="padding: 8px 0; color: #666;">Accommodation:</td>
                <td style="padding: 8px 0; font-weight: bold;">{{ $accommodationType }}</td>
            </tr>
            <tr>
                <td style="padding: 8px 0; color: #666;">Travellers:</td>
                <td style="padding: 8px 0; font-weight: bold;">{{ $travellersCount }}</td>
            </tr>
            <tr>
                <td style="padding: 8px 0; color: #666;">Total Price:</td>
                <td style="padding: 8px 0; font-weight: bold; color: #bf9b30; font-size: 16px;">${{ number_format($totalPrice, 2) }}</td>
            </tr>
            @if($specialRequests)
            <tr>
                <td style="padding: 8px 0; color: #666; vertical-align: top;">Special Requests:</td>
                <td style="padding: 8px 0; font-style: italic;">{{ $specialRequests }}</td>
            </tr>
            @endif
        </table>

        <p>Please review and confirm this booking in the Admin Panel:</p>
        
        <p style="text-align: center; margin: 30px 0;">
            <a href="{{ $adminUrl }}" style="background-color: #000; color: #fff; padding: 12px 25px; border-radius: 6px; text-decoration: none; font-weight: bold; display: inline-block;">Manage Booking Request</a>
        </p>

        <p style="margin-top: 30px; border-top: 1px solid #eee; padding-top: 20px; font-size: 12px; color: #888;">
            Sent automatically by <strong>Nexus Doha System</strong>
        </p>
    </div>
</body>
</html>
