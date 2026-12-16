<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AdminController extends Controller
{
    public function index()
    {
        $users = User::select('id', 'name', 'email', 'role', 'is_verified', 'created_at')
            ->orderBy('created_at', 'desc')
            ->paginate(20);
        
        return response()->json($users);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => 'required|string|min:8',
            'role' => 'required|in:student,coach,admin',
            'is_verified' => 'boolean',
        ]);

        $data['password'] = Hash::make($data['password']);

        // A coach created by an admin is approved unless the admin says otherwise.
        if ($data['role'] === 'coach' && !array_key_exists('is_verified', $data)) {
            $data['is_verified'] = true;
        }

        $user = User::create($data);

        return response()->json($user, 201);
    }

    public function show(User $user)
    {
        return response()->json($user);
    }

    public function update(Request $request, User $user)
    {
        $data = $request->validate([
            'name' => 'sometimes|string|max:255',
            'email' => 'sometimes|string|email|max:255|unique:users,email,' . $user->id,
            'password' => 'sometimes|string|min:8',
            'role' => 'sometimes|in:student,coach,admin',
            'is_verified' => 'boolean',
            'bio' => 'nullable|string',
            'specializations' => 'nullable|array',
        ]);

        if ($user->id === $request->user()->id && isset($data['role']) && $data['role'] !== $user->role) {
            return response()->json(['message' => 'You cannot change your own role.'], 422);
        }

        if (isset($data['password'])) {
            $data['password'] = Hash::make($data['password']);
        }

        $user->update($data);

        // Revoking approval logs the coach out everywhere.
        if ($user->role === 'coach' && !$user->is_verified) {
            $user->tokens()->delete();
        }

        return response()->json($user);
    }

    /**
     * Approve a coach application.
     */
    public function approve(User $user)
    {
        if ($user->role !== 'coach') {
            return response()->json(['message' => 'Only coach accounts need approval.'], 422);
        }

        $user->update(['is_verified' => true]);

        return response()->json($user);
    }

    /**
     * Reject a coach application: the account stays, as a student account.
     */
    public function reject(User $user)
    {
        if ($user->role !== 'coach' || $user->is_verified) {
            return response()->json(['message' => 'Only pending coach applications can be rejected.'], 422);
        }

        $user->update(['role' => 'student', 'is_verified' => false]);

        return response()->json($user);
    }

    public function destroy(Request $request, User $user)
    {
        if ($user->id === $request->user()->id) {
            return response()->json(['message' => 'You cannot delete your own account.'], 422);
        }

        $user->delete();
        return response()->json(['message' => 'User deleted successfully']);
    }
}
