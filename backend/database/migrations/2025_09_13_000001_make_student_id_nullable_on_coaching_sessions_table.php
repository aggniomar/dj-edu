<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Coaches publish open sessions before a student books them,
     * so student_id must be nullable and price optional.
     */
    public function up(): void
    {
        Schema::table('coaching_sessions', function (Blueprint $table) {
            $table->unsignedBigInteger('student_id')->nullable()->change();
            $table->decimal('price', 10, 2)->nullable()->default(0)->change();
        });
    }

    public function down(): void
    {
        Schema::table('coaching_sessions', function (Blueprint $table) {
            $table->unsignedBigInteger('student_id')->nullable(false)->change();
            $table->decimal('price', 10, 2)->nullable(false)->default(null)->change();
        });
    }
};
