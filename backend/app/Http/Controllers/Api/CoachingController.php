<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\CoachingSession;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class CoachingController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();

        // Open offers: confirmed sessions nobody has booked yet. No student data exposed.
        if ($request->query('status') === 'confirmed') {
            return CoachingSession::with(['coach:id,name'])
                ->where('status', 'confirmed')
                ->whereNull('student_id')
                ->latest()
                ->paginate(20);
        }

        if ($user->role === 'coach') {
            return CoachingSession::with(['student:id,name'])
                ->where('coach_id', $user->id)
                ->latest()
                ->paginate(15);
        }

        if ($user->role === 'student') {
            return CoachingSession::with(['coach:id,name'])
                ->where('student_id', $user->id)
                ->latest()
                ->paginate(15);
        }

        if ($user->role === 'admin') {
            return CoachingSession::with(['student:id,name', 'coach:id,name'])
                ->latest()
                ->paginate(20);
        }

        abort(403);
    }

    public function show(Request $request, CoachingSession $session)
    {
        $user = $request->user();

        $isOpenOffer = $session->status === 'confirmed' && $session->student_id === null;
        $allowed = $user->role === 'admin'
            || $session->coach_id === $user->id
            || ($session->student_id !== null && $session->student_id === $user->id)
            || $isOpenOffer;

        if (!$allowed) {
            abort(403);
        }

        return $isOpenOffer
            ? $session->load(['coach:id,name'])
            : $session->load(['student:id,name', 'coach:id,name']);
    }

    public function store(Request $request)
    {
        $user = $request->user();
        if (!in_array($user->role, ['coach', 'admin'], true)) {
            abort(403, 'Only coaches or admins can create coaching sessions.');
        }

        // Coaches always create sessions for themselves; any coach_id they send is ignored.
        $coachRule = $user->role === 'admin'
            ? ['required', 'integer', Rule::exists('users', 'id')->where('role', 'coach')]
            : ['exclude'];

        $this->denyPendingCoach($user);

        $data = $request->validate([
            'coach_id' => $coachRule,
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'scheduled_at' => 'required|date',
            'duration_minutes' => 'nullable|integer|min:1',
            'price' => 'nullable|numeric|min:0',
            'meeting_link' => 'nullable|url',
            'status' => 'nullable|in:pending,confirmed',
        ]);

        if ($user->role === 'coach') {
            $data['coach_id'] = $user->id;
        }

        $data['student_id'] = null;
        $data['status'] = $data['status'] ?? 'pending';
        $data['price'] = $data['price'] ?? 0;
        if (!isset($data['duration_minutes'])) {
            unset($data['duration_minutes']);
        }

        $session = CoachingSession::create($data);

        return response()->json($session->fresh(), 201);
    }

    public function book(Request $request, CoachingSession $session)
    {
        $user = $request->user();
        if ($user->role !== 'student') {
            abort(403);
        }

        // Atomic claim: only succeeds if the session is still open.
        $claimed = CoachingSession::whereKey($session->id)
            ->whereNull('student_id')
            ->where('status', 'confirmed')
            ->update(['student_id' => $user->id]);

        if ($claimed === 0) {
            return response()->json(['message' => 'Session is no longer available'], 409);
        }

        return $session->fresh()->load(['coach:id,name']);
    }

    public function update(Request $request, CoachingSession $session)
    {
        $user = $request->user();

        $this->denyPendingCoach($user);

        if ($user->role === 'admin' || ($user->role === 'coach' && $session->coach_id === $user->id)) {
            $data = $request->validate([
                'title' => 'sometimes|string|max:255',
                'description' => 'nullable|string',
                'scheduled_at' => 'sometimes|date',
                'duration_minutes' => 'nullable|integer|min:1',
                'status' => 'sometimes|in:pending,confirmed,completed,cancelled,no_show',
                'price' => 'nullable|numeric|min:0',
                'meeting_link' => 'nullable|url',
                'notes' => 'nullable|string',
                'student_notes' => 'nullable|string',
                'materials' => 'nullable|array',
                'feedback' => 'nullable|string',
                'rating' => 'nullable|numeric|min:1|max:5',
            ]);
        } elseif ($user->role === 'student' && $session->student_id !== null && $session->student_id === $user->id) {
            $forbidden = array_diff(array_keys($request->all()), ['student_notes', 'feedback', 'rating']);
            if (!empty($forbidden)) {
                abort(403, 'Students may only update student_notes, feedback and rating.');
            }
            $data = $request->validate([
                'student_notes' => 'nullable|string',
                'feedback' => 'nullable|string',
                'rating' => 'nullable|numeric|min:1|max:5',
            ]);
        } else {
            abort(403);
        }

        $session->update($data);

        return $session->fresh()->load(['student:id,name', 'coach:id,name']);
    }

    public function destroy(Request $request, CoachingSession $session)
    {
        $user = $request->user();
        $this->denyPendingCoach($user);
        $isOwnerCoach = $user->role === 'coach' && $session->coach_id === $user->id;

        if ($user->role !== 'admin' && !$isOwnerCoach) {
            abort(403);
        }

        $session->delete();

        return response()->json(['message' => 'Deleted']);
    }

    private function denyPendingCoach(User $user): void
    {
        if ($user->isPendingCoach()) {
            abort(response()->json(['message' => User::PENDING_COACH_MESSAGE, 'pending_approval' => true], 403));
        }
    }
}
