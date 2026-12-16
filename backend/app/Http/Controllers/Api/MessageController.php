<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Message;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Validator;

class MessageController extends Controller
{
    /**
     * Get all conversations for the authenticated user
     */
    public function getConversations(Request $request): JsonResponse
    {
        $user = $request->user();
        
        // Get all unique conversations (both sent and received)
        $conversations = Message::where('sender_id', $user->id)
            ->orWhere('receiver_id', $user->id)
            ->with(['sender', 'receiver'])
            ->orderBy('created_at', 'desc')
            ->get()
            ->groupBy(function ($message) use ($user) {
                if ($message->sender_id === $user->id) {
                    return $message->receiver_id;
                } else {
                    return $message->sender_id;
                }
            })
            ->map(function ($messages) use ($user) {
                $latestMessage = $messages->first();
                $otherUser = $latestMessage->sender_id === $user->id 
                    ? $latestMessage->receiver 
                    : $latestMessage->sender;
                
                $unreadCount = $messages->where('receiver_id', $user->id)
                    ->where('is_read', false)
                    ->count();
                
                return [
                    'user' => [
                        'id' => $otherUser->id,
                        'name' => $otherUser->name,
                        'email' => $otherUser->email,
                        'role' => $otherUser->role,
                        'profile_image' => $otherUser->profile_image,
                    ],
                    'latest_message' => [
                        'id' => $latestMessage->id,
                        'message' => $latestMessage->message,
                        'created_at' => $latestMessage->created_at,
                        'is_read' => $latestMessage->is_read,
                    ],
                    'unread_count' => $unreadCount,
                ];
            })
            ->values();

        return response()->json($conversations);
    }

    /**
     * Get messages between authenticated user and another user
     */
    public function getMessages(Request $request, $userId): JsonResponse
    {
        $user = $request->user();
        
        // Verify the other user exists
        $otherUser = User::findOrFail($userId);
        
        $messages = Message::where(function ($query) use ($user, $userId) {
            $query->where('sender_id', $user->id)
                  ->where('receiver_id', $userId);
        })->orWhere(function ($query) use ($user, $userId) {
            $query->where('sender_id', $userId)
                  ->where('receiver_id', $user->id);
        })
        ->with(['sender', 'receiver'])
        ->orderBy('created_at', 'asc')
        ->get();

        // Mark messages as read
        Message::where('sender_id', $userId)
            ->where('receiver_id', $user->id)
            ->where('is_read', false)
            ->update([
                'is_read' => true,
                'read_at' => now()
            ]);

        return response()->json([
            'messages' => $messages,
            'other_user' => [
                'id' => $otherUser->id,
                'name' => $otherUser->name,
                'email' => $otherUser->email,
                'role' => $otherUser->role,
                'profile_image' => $otherUser->profile_image,
            ]
        ]);
    }

    /**
     * Send a message
     */
    public function sendMessage(Request $request): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'receiver_id' => 'required|exists:users,id',
            'message' => 'required|string|max:1000',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $user = $request->user();
        if ($user->isPendingCoach()) {
            return response()->json(['message' => User::PENDING_COACH_MESSAGE, 'pending_approval' => true], 403);
        }
        $receiverId = $request->receiver_id;
        
        // Check if receiver exists and is a coach (students can only message coaches)
        $receiver = User::findOrFail($receiverId);
        
        if ($user->isStudent() && !$receiver->isCoach()) {
            return response()->json(['message' => 'Students can only message coaches'], 403);
        }

        $message = Message::create([
            'sender_id' => $user->id,
            'receiver_id' => $receiverId,
            'message' => $request->message,
        ]);

        $message->load(['sender', 'receiver']);

        return response()->json([
            'message' => 'Message sent successfully',
            'data' => $message
        ], 201);
    }

    /**
     * Get all coaches for students to message
     */
    public function getCoaches(Request $request): JsonResponse
    {
        $query = User::where('role', 'coach')
            ->select('id', 'name', 'email', 'role', 'profile_image', 'specializations', 'bio');

        // Students see only verified coaches; coaches can see all coaches
        if (!$request->user()?->isCoach()) {
            $query->where('is_verified', true);
        }

        $coaches = $query->orderBy('name')->get();

        return response()->json($coaches);
    }

    /**
     * Get all students for coaches to message
     */
    public function getStudents(Request $request): JsonResponse
    {
        $students = User::where('role', 'student')
            ->select('id', 'name', 'email', 'role', 'profile_image')
            ->orderBy('name')
            ->get();

        return response()->json($students);
    }

    /**
     * Get unread message count
     */
    public function getUnreadCount(Request $request): JsonResponse
    {
        $user = $request->user();
        
        $unreadCount = Message::where('receiver_id', $user->id)
            ->where('is_read', false)
            ->count();

        return response()->json(['unread_count' => $unreadCount]);
    }
}
