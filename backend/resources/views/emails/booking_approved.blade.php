<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Booking Confirmed — Invoice</title>
</head>
<body style="font-family: 'Helvetica Neue', Arial, sans-serif; background-color: #f4f4f5; padding: 30px 10px; color: #333; margin: 0;">
    <div style="max-width: 640px; margin: 0 auto; background: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 8px 30px rgba(0,0,0,0.08);">
        
        {{-- Header Banner --}}
        <div style="background: linear-gradient(135deg, #0f2b4a 0%, #1a3a5c 100%); padding: 40px 30px; text-align: center;">
            <h1 style="color: #bf9b30; font-size: 28px; margin: 0 0 6px 0; letter-spacing: 0.5px;">Booking Confirmed ✓</h1>
            <p style="color: rgba(255,255,255,0.7); font-size: 14px; margin: 0;">Your tour has been approved by our curators</p>
        </div>

        <div style="padding: 35px 30px;">

            {{-- Greeting --}}
            <p style="font-size: 16px; margin: 0 0 5px 0;">Dear <strong>{{ $customerName }}</strong>,</p>
            <p style="color: #666; font-size: 14px; line-height: 1.7; margin: 0 0 25px 0;">
                Great news! Your booking request for <strong style="color: #111;">{{ $packageName }}</strong> has been reviewed and <strong style="color: #16a34a;">approved</strong>. Below is your estimated invoice and booking confirmation details.
            </p>

            {{-- Invoice Box --}}
            <div style="border: 1px solid #e5e7eb; border-radius: 10px; overflow: hidden; margin-bottom: 30px;">
                
                {{-- Invoice Header --}}
                <div style="background: #fafafa; padding: 16px 20px; border-bottom: 1px solid #e5e7eb; display: flex; justify-content: space-between;">
                    <table style="width: 100%;">
                        <tr>
                            <td style="font-weight: 700; color: #111; font-size: 16px;">INVOICE</td>
                            <td style="text-align: right; color: #666; font-size: 13px;">Reference: <strong style="color: #111;">#{{ $bookingId }}</strong></td>
                        </tr>
                    </table>
                </div>

                {{-- Booking Info Grid --}}
                <div style="padding: 20px;">
                    <table style="width: 100%; border-collapse: collapse;">
                        <tr>
                            <td style="padding: 10px 0; color: #888; font-size: 13px; width: 40%; border-bottom: 1px solid #f3f4f6;">Tour Package</td>
                            <td style="padding: 10px 0; font-weight: 600; text-align: right; border-bottom: 1px solid #f3f4f6;">{{ $packageName }}</td>
                        </tr>
                        <tr>
                            <td style="padding: 10px 0; color: #888; font-size: 13px; border-bottom: 1px solid #f3f4f6;">Duration</td>
                            <td style="padding: 10px 0; font-weight: 600; text-align: right; border-bottom: 1px solid #f3f4f6;">{{ $packageDuration }} Days</td>
                        </tr>
                        <tr>
                            <td style="padding: 10px 0; color: #888; font-size: 13px; border-bottom: 1px solid #f3f4f6;">Start Date</td>
                            <td style="padding: 10px 0; font-weight: 600; text-align: right; border-bottom: 1px solid #f3f4f6;">{{ $bookingDate }}</td>
                        </tr>
                        <tr>
                            <td style="padding: 10px 0; color: #888; font-size: 13px; border-bottom: 1px solid #f3f4f6;">Accommodation Tier</td>
                            <td style="padding: 10px 0; font-weight: 600; text-align: right; border-bottom: 1px solid #f3f4f6;">{{ $accommodationType }}</td>
                        </tr>
                        <tr>
                            <td style="padding: 10px 0; color: #888; font-size: 13px; border-bottom: 1px solid #f3f4f6;">Lead Guest</td>
                            <td style="padding: 10px 0; font-weight: 600; text-align: right; border-bottom: 1px solid #f3f4f6;">{{ $customerName }}</td>
                        </tr>
                        <tr>
                            <td style="padding: 10px 0; color: #888; font-size: 13px; border-bottom: 1px solid #f3f4f6;">Email</td>
                            <td style="padding: 10px 0; font-weight: 600; text-align: right; border-bottom: 1px solid #f3f4f6;">{{ $customerEmail }}</td>
                        </tr>
                        @if($customerPhone)
                        <tr>
                            <td style="padding: 10px 0; color: #888; font-size: 13px; border-bottom: 1px solid #f3f4f6;">Phone</td>
                            <td style="padding: 10px 0; font-weight: 600; text-align: right; border-bottom: 1px solid #f3f4f6;">{{ $customerPhone }}</td>
                        </tr>
                        @endif
                        @if($specialRequests)
                        <tr>
                            <td style="padding: 10px 0; color: #888; font-size: 13px; vertical-align: top; border-bottom: 1px solid #f3f4f6;">Special Requests</td>
                            <td style="padding: 10px 0; text-align: right; font-style: italic; color: #555; border-bottom: 1px solid #f3f4f6;">{{ $specialRequests }}</td>
                        </tr>
                        @endif
                    </table>
                </div>

                {{-- Price Breakdown --}}
                <div style="background: #fafafa; padding: 20px; border-top: 1px solid #e5e7eb;">
                    <table style="width: 100%; border-collapse: collapse;">
                        <tr>
                            <td style="padding: 6px 0; color: #888; font-size: 13px;">Base Package Price</td>
                            <td style="padding: 6px 0; text-align: right; font-size: 14px;">${{ number_format($basePrice, 2) }} / person</td>
                        </tr>
                        <tr>
                            <td style="padding: 6px 0; color: #888; font-size: 13px;">Accommodation Upgrade</td>
                            <td style="padding: 6px 0; text-align: right; font-size: 14px;">+${{ number_format($upgradeCost, 2) }} / person</td>
                        </tr>
                        <tr>
                            <td style="padding: 6px 0; color: #888; font-size: 13px;">Number of Travellers</td>
                            <td style="padding: 6px 0; text-align: right; font-size: 14px;">× {{ $travellersCount }}</td>
                        </tr>
                    </table>

                    {{-- Total --}}
                    <div style="margin-top: 15px; padding-top: 15px; border-top: 2px solid #e5e7eb;">
                        <table style="width: 100%;">
                            <tr>
                                <td style="font-size: 16px; font-weight: 700; color: #111;">Estimated Total</td>
                                <td style="text-align: right; font-size: 26px; font-weight: 800; color: #bf9b30;">${{ number_format($totalPrice, 2) }}</td>
                            </tr>
                        </table>
                    </div>
                </div>
            </div>

            {{-- Confirmation Note --}}
            <div style="background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 8px; padding: 16px 20px; margin-bottom: 25px;">
                <p style="margin: 0; font-size: 14px; color: #15803d; line-height: 1.6;">
                    <strong>✓ Confirmed & Ready</strong><br>
                    Your tour is locked in. Our curators are finalizing your bespoke itinerary and will share day-by-day activity guides inside your dashboard. No online payment is required — all payments are handled on-site.
                </p>
            </div>

            {{-- CTA Button --}}
            <p style="text-align: center; margin: 30px 0;">
                <a href="{{ $dashboardUrl }}" style="background: linear-gradient(135deg, #0f2b4a, #1a4a7a); color: #fff; padding: 14px 32px; border-radius: 8px; text-decoration: none; font-weight: 700; font-size: 15px; display: inline-block; letter-spacing: 0.3px;">View My Booking</a>
            </p>

            {{-- Contact --}}
            <p style="color: #888; font-size: 13px; line-height: 1.6; margin-bottom: 0;">
                If you have any questions about your tour, itinerary, or payment process, reply directly to this email or contact our travel curators.
            </p>
        </div>

        {{-- Footer --}}
        <div style="background: #fafafa; border-top: 1px solid #e5e7eb; padding: 20px 30px; text-align: center;">
            <p style="margin: 0; font-size: 12px; color: #999; line-height: 1.6;">
                <strong>Nexus Doha</strong> — Premium Tourism & Travel<br>
                State of Qatar<br>
                This is an automatically generated invoice. Please keep it for your records.
            </p>
        </div>
    </div>
</body>
</html>
