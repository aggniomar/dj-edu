<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Lesson extends Model
{
    use HasFactory;

    protected $fillable = [
        'course_id',
        'title',
        'description',
        'slug',
        'content',
        'video_url',
        'audio_url',
        'duration_minutes',
        'sort_order',
        'is_preview',
        'is_published',
        'resources',
        'objectives',
    ];

    protected function casts(): array
    {
        return [
            'is_preview' => 'boolean',
            'is_published' => 'boolean',
            'resources' => 'array',
            'objectives' => 'array',
        ];
    }

    public function course()
    {
        return $this->belongsTo(Course::class);
    }
}
