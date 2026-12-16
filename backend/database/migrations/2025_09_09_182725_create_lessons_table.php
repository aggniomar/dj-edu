<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('lessons', function (Blueprint $table) {
            $table->id();
            $table->foreignId('course_id')->constrained('courses');
            $table->string('title');
            $table->text('description')->nullable();
            $table->string('slug');
            $table->text('content')->nullable(); // Lesson content/transcript
            $table->string('video_url')->nullable();
            $table->string('audio_url')->nullable();
            $table->integer('duration_minutes')->nullable();
            $table->integer('sort_order')->default(0);
            $table->boolean('is_preview')->default(false); // Free preview lesson
            $table->boolean('is_published')->default(false);
            $table->json('resources')->nullable(); // Downloadable resources
            $table->json('objectives')->nullable(); // Learning objectives
            $table->timestamps();
            
            $table->unique(['course_id', 'slug']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('lessons');
    }
};
