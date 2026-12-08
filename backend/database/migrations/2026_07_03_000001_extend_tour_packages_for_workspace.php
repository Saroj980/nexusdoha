<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('tour_packages', function (Blueprint $table) {
            $table->text('short_description')->nullable()->after('overview');
            $table->longText('long_description')->nullable()->after('short_description');
            $table->string('tour_type')->default('group')->after('duration_type');
            $table->string('best_time')->nullable()->after('tour_type');
            $table->string('difficulty')->default('easy')->after('best_time');
            $table->json('languages')->nullable()->after('difficulty');
            $table->decimal('child_price', 10, 2)->nullable()->after('price');
            $table->decimal('private_tour_price', 10, 2)->nullable()->after('child_price');
            $table->string('discount_type')->nullable()->after('private_tour_price');
            $table->decimal('discount_value', 10, 2)->nullable()->after('discount_type');
            $table->string('currency', 3)->default('QAR')->after('discount_value');
            $table->unsignedSmallInteger('group_size_min')->nullable()->after('currency');
            $table->unsignedSmallInteger('group_size_max')->nullable()->after('group_size_min');
            $table->string('pickup_location')->nullable()->after('group_size_max');
            $table->text('cancellation_policy')->nullable()->after('pickup_location');
            $table->json('perfect_for')->nullable()->after('cancellation_policy');
            $table->decimal('map_lat', 10, 7)->nullable()->after('perfect_for');
            $table->decimal('map_lng', 10, 7)->nullable()->after('map_lat');
            $table->json('map_route')->nullable()->after('map_lng');
            $table->decimal('average_rating', 3, 2)->default(0)->after('map_route');
            $table->unsignedInteger('views_count')->default(0)->after('average_rating');
            $table->unsignedInteger('bookings_count')->default(0)->after('views_count');
            $table->string('og_image')->nullable()->after('seo_keywords');
        });
    }

    public function down(): void
    {
        Schema::table('tour_packages', function (Blueprint $table) {
            $table->dropColumn([
                'short_description', 'long_description', 'tour_type', 'best_time', 'difficulty',
                'languages', 'child_price', 'private_tour_price', 'discount_type', 'discount_value',
                'currency', 'group_size_min', 'group_size_max', 'pickup_location', 'cancellation_policy',
                'perfect_for', 'map_lat', 'map_lng', 'map_route', 'average_rating', 'views_count',
                'bookings_count', 'og_image',
            ]);
        });
    }
};
