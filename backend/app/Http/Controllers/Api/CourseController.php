<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Course;
use App\Models\Enrollment;
use Illuminate\Http\Request;

class CourseController extends Controller
{
    public function index(Request $request)
    {
        $query = Course::query()->with(['instructor:id,name', 'genre:id,name,slug']);

        if ($genre = $request->query('genre')) {
            $query->whereHas('genre', fn($q) => $q->where('slug', $genre));
        }
        if ($level = $request->query('level')) {
            $query->where('skill_level', $level);
        }
        if ($format = $request->query('format')) {
            $query->where('format', $format);
        }
        // Only coaches (their own courses) and admins may see unpublished courses.
        $user = $request->user();
        $wantsUnpublished = $request->has('published') && !$request->boolean('published');
        if ($wantsUnpublished && $user && $user->role === 'admin') {
            // all courses
        } elseif ($wantsUnpublished && $user && $user->role === 'coach') {
            $query->where(function ($q) use ($user) {
                $q->where('is_published', true)->orWhere('instructor_id', $user->id);
            });
        } else {
            $query->where('is_published', true);
        }

        return $query->paginate(12);
    }

    public function show(Request $request, Course $course)
    {
        $user = $request->user();
        if (!$course->is_published && !($user && ($user->role === 'admin' || $course->instructor_id === $user->id))) {
            abort(404);
        }

        $course->load(['instructor:id,name', 'genre:id,name,slug', 'lessons' => function($q){
            $q->select('id','course_id','title','slug','duration_minutes','is_preview','sort_order')->where('is_published', true);
        }]);
        return $course;
    }

    public function store(Request $request)
    {
        $this->authorizeCoachOrAdmin($request->user());

        $data = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'slug' => 'required|string|unique:courses,slug',
            'short_description' => 'nullable|string',
            'thumbnail' => 'nullable|string',
            'preview_video' => 'nullable|string',
            'skill_level' => 'required|in:beginner,intermediate,advanced,masterclass',
            'format' => 'required|in:self_paced,live_class,workshop,bootcamp',
            'price' => 'nullable|numeric',
            'is_free' => 'boolean',
            'is_published' => 'boolean',
            'duration_minutes' => 'nullable|integer',
            'prerequisites' => 'array',
            'learning_objectives' => 'array',
            'genre_id' => 'required|exists:genres,id',
        ]);

        $data['instructor_id'] = $request->user()->id;

        $course = Course::create($data);
        return response()->json($course, 201);
    }

    public function update(Request $request, Course $course)
    {
        $this->authorizeCoachOrAdmin($request->user());
        if ($request->user()->role === 'coach' && $course->instructor_id !== $request->user()->id) {
            abort(403, 'You can only edit your own courses.');
        }

        $data = $request->validate([
            'title' => 'sometimes|string|max:255',
            'description' => 'sometimes|string',
            'slug' => 'sometimes|string|unique:courses,slug,' . $course->id,
            'short_description' => 'nullable|string',
            'thumbnail' => 'nullable|string',
            'preview_video' => 'nullable|string',
            'skill_level' => 'sometimes|in:beginner,intermediate,advanced,masterclass',
            'format' => 'sometimes|in:self_paced,live_class,workshop,bootcamp',
            'price' => 'nullable|numeric',
            'is_free' => 'boolean',
            'is_published' => 'boolean',
            'duration_minutes' => 'nullable|integer',
            'prerequisites' => 'array',
            'learning_objectives' => 'array',
            'genre_id' => 'sometimes|exists:genres,id',
        ]);

        $course->update($data);
        return $course->fresh();
    }

    public function destroy(Request $request, Course $course)
    {
        $this->authorizeCoachOrAdmin($request->user());
        if ($request->user()->role === 'coach' && $course->instructor_id !== $request->user()->id) {
            abort(403, 'You can only delete your own courses.');
        }
        $course->delete();
        return response()->json(['message' => 'Deleted']);
    }

    public function enroll(Request $request, Course $course)
    {
        $request->validate([
            'payment_method' => 'nullable|string',
        ]);

        if (!$course->is_published) {
            abort(404);
        }

        $enrollment = Enrollment::firstOrCreate(
            ['user_id' => $request->user()->id, 'course_id' => $course->id],
            [
                'status' => 'active',
                'enrolled_at' => now(),
                'amount_paid' => $course->is_free ? 0 : ($course->price ?? 0),
                'payment_method' => $request->input('payment_method'),
            ]
        );

        return response()->json($enrollment, 201);
    }

    public function myCourses(Request $request)
    {
        $enrollments = Enrollment::with('course')->where('user_id', $request->user()->id)->get();
        return $enrollments;
    }

    private function authorizeCoachOrAdmin($user)
    {
        if (!in_array($user->role, ['coach','admin'])) {
            abort(403, 'Only coaches or admins can perform this action.');
        }
        if ($user->isPendingCoach()) {
            abort(403, \App\Models\User::PENDING_COACH_MESSAGE);
        }
    }
}
