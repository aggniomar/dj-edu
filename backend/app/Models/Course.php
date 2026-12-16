<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Course extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'description',
        'slug',
        'short_description',
        'thumbnail',
        'preview_video',
        'skill_level',
        'format',
        'price',
        'is_free',
        'is_published',
        'duration_minutes',
        'lessons_count',
        'prerequisites',
        'learning_objectives',
        'instructor_id',
        'genre_id',
        'enrollment_count',
        'rating',
        'rating_count',
    ];

    protected function casts(): array
    {
        return [
            'prerequisites' => 'array',
            'learning_objectives' => 'array',
            'is_free' => 'boolean',
            'is_published' => 'boolean',
            'price' => 'decimal:2',
            'rating' => 'decimal:2',
        ];
    }

    // Relationships
    public function instructor()
    {
        return $this->belongsTo(User::class, 'instructor_id');
    }

    public function genre()
    {
        return $this->belongsTo(Genre::class);
    }

    public function lessons()
    {
        return $this->hasMany(Lesson::class)->orderBy('sort_order');
    }

    public function enrollments()
    {
        return $this->hasMany(Enrollment::class);
    }

    // Helper methods
    public function getFormattedPriceAttribute()
    {
        return $this->is_free ? 'Free' : '$' . number_format($this->price, 2);
    }

    public function getDurationFormattedAttribute()
    {
        if (!$this->duration_minutes) return null;
        
        $hours = floor($this->duration_minutes / 60);
        $minutes = $this->duration_minutes % 60;
        
        if ($hours > 0) {
            return $minutes > 0 ? "{$hours}h {$minutes}m" : "{$hours}h";
        }
        
        return "{$minutes}m";
    }
}
