<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Models\User;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{

    public function register(Request $request)
    {
        $request->validate([
            'username' => 'required|string|unique:users,username',
            'password' => 'required|string|min:6',
            'role' => 'required|string',
        ]);

        // Get last user ID
        $lastUser = User::orderBy('userId', 'desc')->first();

        if ($lastUser) {
            // Extract number from last ID, e.g., U005 → 5
            $lastNumber = (int) substr($lastUser->userId, 1);
            $newNumber = $lastNumber + 1;
        } else {
            // First user
            $newNumber = 1;
        }

        // Format ID like U001, U002, U010
        $newUserId = 'U' . str_pad($newNumber, 3, '0', STR_PAD_LEFT);

        // Create user
        $user = User::create([
            'userId' => $newUserId,
            'username' => $request->username,
            'password' => Hash::make($request->password),
            'role' => $request->role,
        ]);

        return response()->json([
            'message' => 'User registered successfully',
            'user' => $user
        ], 201);
    }
    
    public function login(Request $request)
      {
        $request->validate([
            'username' => 'required|string',
            'password' => 'required|string',
        ]);

        $user = User::where('username', $request->username)->first();

        if (!$user || !Hash::check($request->password, $user->password)) {
            return response()->json(['message' => 'Invalid credentials'], 401);
        }

        session(['user' => $user->userId]);

        return response()->json([
            'message' => 'Login successful',
            'userId' => $user->userId,
            'username' => $user->username,
            'role' => $user->role,
        ]);
    }

    public function logout(Request $request)
    {
        $request->session()->forget('user');
        return response()->json(['message' => 'Logged out']);
    }

    public function checkSession(Request $request)
    {
        if ($request->session()->has('user')) {
            $userId = $request->session()->get('user');
            $user = User::find($userId);
            return response()->json([
                'loggedIn' => true,
                'userId' => $user->userId,
                'username' => $user->username,
                'role' => $user->role,
            ]);
        }

        return response()->json(['loggedIn' => false]);
    }
}
