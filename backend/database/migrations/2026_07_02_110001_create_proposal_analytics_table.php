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
        Schema::create('proposal_analytics', function (Blueprint $table) {
            $table->id();
            $table->foreignId('tour_proposal_id')->constrained('tour_proposals')->onDelete('cascade');
            $table->string('event_type'); // sent, opened, first_viewed, last_viewed, view, pdf_download, booking_started, booking_completed
            $table->string('ip_address')->nullable();
            $table->text('user_agent')->nullable();
            $table->timestamp('created_at')->useCurrent();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('proposal_analytics');
    }
};
