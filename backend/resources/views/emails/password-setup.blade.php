<!DOCTYPE html>
<html>

<head>
    <meta charset="utf-8">
</head>

<body style="font-family: Arial, sans-serif; padding: 20px;">
    <h2>Set Up Your Password</h2>
    <p>Hello {{ $user->name }},</p>
    <p>Please click the link below to set up your password for your new Nexus Doha account:</p>
    <p>
        <a href="{{ env('FRONTEND_URL', 'http://localhost:3000') }}/reset-password?token={{ $token }}&email={{ urlencode($user->email) }}"
            style="display:inline-block; padding: 10px 20px; background-color: #007bff; color: #fff; text-decoration: none; border-radius: 5px;">
            Set Password
        </a>
    </p>
    <p>If you did not request this, please ignore this email.</p>
    <p>Best regards,<br>Nexus Doha Team</p>
</body>

</html>