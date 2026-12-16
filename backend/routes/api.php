<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\CourseController;
use App\Http\Controllers\Api\CoachingController;
use App\Http\Controllers\Api\AdminController;
use App\Http\Controllers\Api\AdminCourseController;
use App\Http\Controllers\Api\MessageController;
use App\Models\Genre;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| All routes are prefixed with /api. Protected routes use Sanctum bearer
| tokens; role checks use the `role` middleware alias.
|
*/

// Public routes (rate limited: 10 requests / minute)
Route::post('/register', [AuthController::class, 'register'])->middleware('throttle:10,1');
Route::post('/login', [AuthController::class, 'login'])->middleware('throttle:10,1');

// Protected routes
Route::middleware('auth:sanctum')->group(function () {
    // Authentication
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', [AuthController::class, 'me']);
    
    // Courses
    Route::get('/courses', [CourseController::class, 'index']);
    Route::get('/courses/{course}', [CourseController::class, 'show']);
    Route::post('/courses', [CourseController::class, 'store'])->middleware('role:coach,admin');
    Route::put('/courses/{course}', [CourseController::class, 'update'])->middleware('role:coach,admin');
    Route::delete('/courses/{course}', [CourseController::class, 'destroy'])->middleware('role:coach,admin');
    
    // Course enrollment
    Route::post('/courses/{course}/enroll', [CourseController::class, 'enroll'])->middleware('role:student');
    Route::get('/my-courses', [CourseController::class, 'myCourses'])->middleware('role:student');
    
    // Coaching sessions
    Route::get('/coaching-sessions', [CoachingController::class, 'index']);
    Route::post('/coaching-sessions', [CoachingController::class, 'store']);
    Route::get('/coaching-sessions/{session}', [CoachingController::class, 'show']);
    Route::post('/coaching-sessions/{session}/book', [CoachingController::class, 'book'])->middleware('role:student');
    Route::put('/coaching-sessions/{session}', [CoachingController::class, 'update']);
    Route::delete('/coaching-sessions/{session}', [CoachingController::class, 'destroy']);
    
    // Student dashboard
    Route::get('/student/dashboard', function (Request $request) {
        $user = $request->user();
        return response()->json([
            'user' => $user,
            'enrollments' => $user->enrollments()->with('course')->get(),
            'coaching_sessions' => $user->coachingSessionsAsStudent()->with('coach')->get(),
        ]);
    })->middleware('role:student');
    
    // Coach dashboard
    Route::get('/coach/dashboard', function (Request $request) {
        $user = $request->user();
        return response()->json([
            'user' => $user,
            'courses' => $user->courses()->with('genre')->get(),
            'coaching_sessions' => $user->coachingSessionsAsCoach()->with('student')->get(),
        ]);
    })->middleware('role:coach');
    
    // Admin dashboard
    Route::get('/admin/dashboard', function (Request $request) {
        $user = $request->user();
        return response()->json([
            'user' => $user,
            'stats' => [
                'total_users' => \App\Models\User::count(),
                'total_courses' => \App\Models\Course::count(),
                'total_enrollments' => \App\Models\Enrollment::count(),
                'total_coaching_sessions' => \App\Models\CoachingSession::count(),
            ],
        ]);
    })->middleware('role:admin');

    // Admin: coaching session history
    Route::get('/admin/coaching-sessions', function () {
        return \App\Models\CoachingSession::with(['coach:id,name,email', 'student:id,name'])->orderByDesc('created_at')->get();
    })->middleware('role:admin');
    
    // Admin user management
    Route::get('/admin/users', [AdminController::class, 'index'])->middleware('role:admin');
    Route::post('/admin/users', [AdminController::class, 'store'])->middleware('role:admin');
    Route::get('/admin/users/{user}', [AdminController::class, 'show'])->middleware('role:admin');
    Route::put('/admin/users/{user}', [AdminController::class, 'update'])->middleware('role:admin');
    Route::delete('/admin/users/{user}', [AdminController::class, 'destroy'])->middleware('role:admin');
    Route::patch('/admin/users/{user}/approve', [AdminController::class, 'approve'])->middleware('role:admin');
    Route::patch('/admin/users/{user}/reject', [AdminController::class, 'reject'])->middleware('role:admin');
    
    // Admin course management
    Route::get('/admin/courses', [AdminCourseController::class, 'index'])->middleware('role:admin');
    Route::post('/admin/courses', [AdminCourseController::class, 'store'])->middleware('role:admin');
    Route::get('/admin/courses/{course}', [AdminCourseController::class, 'show'])->middleware('role:admin');
    Route::put('/admin/courses/{course}', [AdminCourseController::class, 'update'])->middleware('role:admin');
    Route::delete('/admin/courses/{course}', [AdminCourseController::class, 'destroy'])->middleware('role:admin');
    
    // Genres (for forms)
    Route::get('/genres', function () {
        return Genre::select('id', 'name')->orderBy('name')->get();
    });
    
    // Messaging system
    Route::get('/messages/conversations', [MessageController::class, 'getConversations']);
    Route::get('/messages/{userId}', [MessageController::class, 'getMessages']);
    Route::post('/messages', [MessageController::class, 'sendMessage']);
    Route::get('/messages/unread/count', [MessageController::class, 'getUnreadCount']);
    Route::get('/coaches', [MessageController::class, 'getCoaches']);
    Route::get('/students', [MessageController::class, 'getStudents'])->middleware('role:coach,admin');
});
