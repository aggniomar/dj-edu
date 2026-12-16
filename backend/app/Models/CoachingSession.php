<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class CoachingSession extends Model
{
    use HasFactory;

    protected $fillable = [
        'student_id',
        'coach_id',
        'title',
        'description',
        'scheduled_at',
        'duration_minutes',
        'status',
        'price',
        'meeting_link',
        'notes',
        'student_notes',
        'materials',
        'feedback',
        'rating',
    ];

    protected function casts(): array
    {
        return [
            'scheduled_at' => 'datetime',
            'materials' => 'array',
            'rating' => 'decimal:2',
        ];
    }

    public function student()
    {
        return $this->belongsTo(User::class, 'student_id');
    }

    public function coach()
    {
        return $this->belongsTo(User::class, 'coach_id');
    }
}
