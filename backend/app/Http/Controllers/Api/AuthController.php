<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class AuthController extends Controller
{
    public function register(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => 'required|string|min:8|confirmed',
            'role' => 'required|in:student,coach',
        ]);

        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'role' => $request->role,
            // Coach accounts stay inactive until an admin approves them.
            'is_verified' => false,
        ]);

        $token = $user->createToken('auth-token')->plainTextToken;

        $response = [
            'user' => $user,
            'token' => $token,
            'redirect_to' => $this->getRedirectPath($user->role),
        ];

        if ($user->isPendingCoach()) {
            $response['pending_approval'] = true;
            $response['message'] = User::PENDING_COACH_MESSAGE;
        }

        return response()->json($response, 201);
    }

    public function login(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required',
        ]);

        if (!Auth::attempt($request->only('email', 'password'))) {
            throw ValidationException::withMessages([
                'email' => ['The provided credentials are incorrect.'],
            ]);
        }

        $user = Auth::user();

        $user->update(['last_active_at' => now()]);
        
        $token = $user->createToken('auth-token')->plainTextToken;

        return response()->json([
            'user' => $user,
            'token' => $token,
            'redirect_to' => $this->getRedirectPath($user->role),
        ]);
    }

    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json(['message' => 'Logged out successfully']);
    }

    public function me(Request $request)
    {
        return response()->json($request->user());
    }

    private function getRedirectPath($role)
    {
        return match($role) {
            'student' => '/dashboard/student',
            'coach' => '/dashboard/coach',
            'admin' => '/dashboard/admin',
            default => '/dashboard',
        };
    }
}
