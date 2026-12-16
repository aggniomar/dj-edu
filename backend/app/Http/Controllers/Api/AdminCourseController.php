<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Course;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Str;

class AdminCourseController extends Controller
{
    public function index(): JsonResponse
    {
        $courses = Course::with('genre')->get();
        
        return response()->json([
            'courses' => $courses
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'skill_level' => 'required|in:beginner,intermediate,advanced,masterclass',
            'format' => 'required|in:self_paced,live_class,workshop,bootcamp',
            'duration_hours' => 'required|integer|min:1',
            'price' => 'required|numeric|min:0',
            'genre_id' => 'required|exists:genres,id',
            'is_published' => 'boolean'
        ]);

        if ($validator->fails()) {
            return response()->json([
                'errors' => $validator->errors()
            ], 422);
        }

        // Generate unique slug
        $baseSlug = Str::slug($request->title);
        $slug = $baseSlug;
        $i = 2;
        while (Course::where('slug', $slug)->exists()) {
            $slug = $baseSlug . '-' . $i;
            $i++;
        }

        $course = Course::create([
            'title' => $request->title,
            'description' => $request->description,
            'slug' => $slug,
            'skill_level' => $request->skill_level,
            'format' => $request->format,
            'duration_minutes' => (int)$request->duration_hours * 60,
            'price' => $request->price,
            'genre_id' => $request->genre_id,
            'is_published' => $request->boolean('is_published', false),
            'instructor_id' => auth()->id()
        ]);

        return response()->json([
            'message' => 'Course created successfully',
            'course' => $course->load('genre')
        ], 201);
    }

    public function show(Course $course): JsonResponse
    {
        return response()->json([
            'course' => $course->load('genre')
        ]);
    }

    public function update(Request $request, Course $course): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'skill_level' => 'required|in:beginner,intermediate,advanced,masterclass',
            'format' => 'required|in:self_paced,live_class,workshop,bootcamp',
            'duration_hours' => 'required|integer|min:1',
            'price' => 'required|numeric|min:0',
            'genre_id' => 'required|exists:genres,id',
            'is_published' => 'boolean'
        ]);

        if ($validator->fails()) {
            return response()->json([
                'errors' => $validator->errors()
            ], 422);
        }

        $course->update([
            'title' => $request->title,
            'description' => $request->description,
            'skill_level' => $request->skill_level,
            'format' => $request->format,
            'duration_minutes' => (int)$request->duration_hours * 60,
            'price' => $request->price,
            'genre_id' => $request->genre_id,
            'is_published' => $request->boolean('is_published', false)
        ]);

        return response()->json([
            'message' => 'Course updated successfully',
            'course' => $course->load('genre')
        ]);
    }

    public function destroy(Course $course): JsonResponse
    {
        $course->delete();

        return response()->json([
            'message' => 'Course deleted successfully'
        ]);
    }
}
