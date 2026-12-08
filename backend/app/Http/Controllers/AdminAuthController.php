<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class AdminAuthController extends Controller
{
    /**
     * Get a JWT via given credentials if user is admin.
     */
    public function login(Request $request)
    {
        $credentials = $request->validate([
            'email' => 'required|email',
            'password' => 'required',
        ]);

        if (!$token = auth()->attempt($credentials)) {
            return $this->error('Unauthorized', 401);
        }

        $user = auth()->user();

        // Check if user has admin or super-admin role
        if (!$user->hasRole('admin') && !$user->hasRole('super-admin')) {
            auth()->logout();
            return $this->error('Unauthorized access. Admin privileges required.', 403);
        }

        return $this->respondWithToken($token);
    }

    /**
     * Get the token array structure.
     */
    protected function respondWithToken($token)
    {
        return $this->success([
            'access_token' => $token,
            'token_type' => 'bearer',
            'expires_in' => config('jwt.ttl', 60) * 60,
            'user' => auth()->user()->load('roles', 'permissions')
        ], 'Admin Token generated');
    }
}
