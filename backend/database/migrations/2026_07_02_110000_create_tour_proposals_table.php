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
        Schema::create('tour_proposals', function (Blueprint $table) {
            $table->id();
            $table->uuid('uuid')->unique();
            $table->string('secure_token')->unique();
            $table->foreignId('tour_package_id')->constrained('tour_packages')->onDelete('cascade');
            $table->foreignId('parent_id')->nullable()->constrained('tour_proposals')->onDelete('set null');
            $table->integer('version')->default(1);
            $table->string('customer_name');
            $table->string('customer_email');
            $table->string('customer_phone')->nullable();
            $table->foreignId('consultant_id')->nullable()->constrained('users')->onDelete('set null');
            $table->date('valid_until')->nullable();
            $table->string('status')->default('draft'); // draft, sent, viewed, negotiation, accepted, booked, expired, cancelled
            $table->text('notes')->nullable();
            $table->boolean('is_active')->default(true);
            $table->timestamps();
            $table->softDeletes();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('tour_proposals');
    }
};
