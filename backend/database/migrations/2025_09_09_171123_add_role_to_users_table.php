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
        Schema::table('users', function (Blueprint $table) {
            $table->enum('role', ['student', 'coach', 'admin'])->default('student');
            $table->string('bio')->nullable();
            $table->string('profile_image')->nullable();
            $table->json('specializations')->nullable(); // For coaches
            $table->string('social_links')->nullable(); // JSON string of social media links
            $table->boolean('is_verified')->default(false);
            $table->timestamp('last_active_at')->nullable();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn(['role', 'bio', 'profile_image', 'specializations', 'social_links', 'is_verified', 'last_active_at']);
        });
    }
};
