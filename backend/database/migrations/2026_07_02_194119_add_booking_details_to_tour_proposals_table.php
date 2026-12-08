<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('tour_proposals', function (Blueprint $table) {
            $table->date('booking_date')->nullable();
            $table->string('accommodation_type')->default('Standard');
            $table->integer('number_of_travellers')->default(1);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('tour_proposals', function (Blueprint $table) {
            $table->dropColumn(['booking_date', 'accommodation_type', 'number_of_travellers']);
        });
    }
};
