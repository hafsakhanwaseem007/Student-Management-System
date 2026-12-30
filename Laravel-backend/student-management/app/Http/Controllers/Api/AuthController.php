<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    public function register(Request $request){
$validate=$request->validate([
'name' => 'required|string|max:255',
'email' => 'required|email|unique:users,email',
 'password' => 'required|min:8|string',
]);
$user=User::create([
'name' => $validate['name'],
'email' => $validate['email'],
'password' => Hash::make($validate['password'])
]);
$token=$user->createToken('auth_token')->plainTextToken;

return response()->json([
'success' => true,
 'message' => 'Registration successful',
 'user' => $user,
  'token' => $token,
],201);
    }

    public function login(Request $request){
$validate=$request->validate([
'email' => 'required|email',
'password' => 'required'
]);
$user=User::where('email',$validate['email'])->first();

if(!$user || !Hash::check($validate['password'],$user->password)){
     return response()->json([
            'success' => false,
            'message' => 'Invalid email or password',
        ], 401);
}

$token=$user->createToken('auth_token')->plainTextToken;

 return response()->json([
        'success' => true,
        'message' => 'Login successful',
        'user' => $user,
        'token' => $token,
    ], 200);
    }

public function logout(Request $request){
$request->user()->currentAccessToken()->delete();
return response()->json([
'success' => true,
'mesage' => 'deleted'
]);
    }
}
