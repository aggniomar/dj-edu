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
        Schema::create('courses', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->text('description');
            $table->string('slug')->unique();
            $table->text('short_description')->nullable();
            $table->string('thumbnail')->nullable();
            $table->string('preview_video')->nullable();
            $table->enum('skill_level', ['beginner', 'intermediate', 'advanced', 'masterclass']);
            $table->enum('format', ['self_paced', 'live_class', 'workshop', 'bootcamp']);
            $table->decimal('price', 10, 2)->default(0);
            $table->boolean('is_free')->default(false);
            $table->boolean('is_published')->default(false);
            $table->integer('duration_minutes')->nullable(); // Total course duration
            $table->integer('lessons_count')->default(0);
            $table->json('prerequisites')->nullable();
            $table->json('learning_objectives')->nullable();
            $table->foreignId('instructor_id')->constrained('users');
            $table->foreignId('genre_id')->constrained('genres');
            $table->integer('enrollment_count')->default(0);
            $table->decimal('rating', 3, 2)->default(0);
            $table->integer('rating_count')->default(0);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('courses');
    }
};
