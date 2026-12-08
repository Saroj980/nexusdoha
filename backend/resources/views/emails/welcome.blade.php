<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Welcome to Nexus Doha</title>
</head>
<body style="font-family: Arial, sans-serif; background-color: #f9f9f9; padding: 20px; color: #333;">
    <div style="max-width: 600px; margin: 0 auto; background: #ffffff; padding: 30px; border-radius: 8px; box-shadow: 0 4px 10px rgba(0,0,0,0.05); border: 1px solid #eee;">
        <h2 style="color: #bf9b30; margin-bottom: 20px;">Welcome to Nexus Doha!</h2>
        <p>Dear {{ $name }},</p>
        <p>Thank you for booking your travel experiences with us! We have automatically created an account for you so you can track your booking status, view itinerary details, and manage your bookings.</p>
        
        <div style="background-color: #f7f7f7; padding: 15px; border-radius: 6px; margin: 20px 0; border-left: 4px solid #bf9b30;">
            <p style="margin: 0 0 8px 0;"><strong>Your Account Credentials:</strong></p>
            <p style="margin: 0 0 5px 0;"><strong>Email:</strong> {{ $email }}</p>
            <p style="margin: 0;"><strong>Temporary Password:</strong> {{ $password }}</p>
        </div>

        <p>Before you log in, we recommend setting up your permanent password using the link below:</p>
        
        <p style="text-align: center; margin: 30px 0;">
            <a href="{{ $setupUrl }}" style="background-color: #000; color: #fff; padding: 12px 25px; border-radius: 6px; text-decoration: none; font-weight: bold; display: inline-block;">Set Up Password</a>
        </p>

        <p>If you have any questions or require custom arrangements, feel free to respond to this email.</p>
        <p style="margin-top: 30px; border-top: 1px solid #eee; padding-top: 20px; font-size: 12px; color: #888;">
            Best regards,<br>
            <strong>Nexus Doha Team</strong><br>
            State of Qatar
        </p>
    </div>
</body>
</html>