<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    /** @use HasFactory<\Database\Factories\UserFactory> */
    use HasFactory, Notifiable, HasApiTokens;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'name',
        'email',
        'password',
        'role',
        'bio',
        'profile_image',
        'specializations',
        'social_links',
        'is_verified',
        'last_active_at',
    ];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var list<string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
            'specializations' => 'array',
            'social_links' => 'array',
            'is_verified' => 'boolean',
            'last_active_at' => 'datetime',
        ];
    }

    // Relationships
    public function courses()
    {
        return $this->hasMany(Course::class, 'instructor_id');
    }

    public function enrollments()
    {
        return $this->hasMany(Enrollment::class);
    }

    public function coachingSessionsAsStudent()
    {
        return $this->hasMany(CoachingSession::class, 'student_id');
    }

    public function coachingSessionsAsCoach()
    {
        return $this->hasMany(CoachingSession::class, 'coach_id');
    }

    public function forumPosts()
    {
        return $this->hasMany(ForumPost::class);
    }

    public function sentMessages()
    {
        return $this->hasMany(Message::class, 'sender_id');
    }

    public function receivedMessages()
    {
        return $this->hasMany(Message::class, 'receiver_id');
    }

    // Helper methods
    public function isStudent()
    {
        return $this->role === 'student';
    }

    public function isCoach()
    {
        return $this->role === 'coach';
    }

    public function isAdmin()
    {
        return $this->role === 'admin';
    }

    public const PENDING_COACH_MESSAGE = 'Your coach application is pending admin approval';

    /**
     * A coach who signed up but has not been approved by an admin yet.
     */
    public function isPendingCoach(): bool
    {
        return $this->role === 'coach' && !$this->is_verified;
    }
}
