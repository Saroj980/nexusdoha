<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('itinerary_days', function (Blueprint $table) {
            $table->string('time')->nullable()->after('title');
            $table->string('location')->nullable()->after('description');
            $table->text('notes')->nullable()->after('accommodation');
            $table->unsignedInteger('sort_order')->default(0)->after('day_number');
        });
    }

    public function down(): void
    {
        Schema::table('itinerary_days', function (Blueprint $table) {
            $table->dropColumn(['time', 'location', 'notes', 'sort_order']);
        });
    }
};
