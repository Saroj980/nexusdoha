<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Country;
use App\Models\Region;
use App\Models\City;
use App\Models\Amenity;
use App\Models\Hotel;
use App\Models\RoomType;

class AccommodationSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // 1. Seed Cities for Regions if empty
        $dohaRegion = Region::where('name', 'Doha')->first();
        if ($dohaRegion) {
            City::firstOrCreate(['name' => 'West Bay'], ['region_id' => $dohaRegion->id, 'status' => true]);
            City::firstOrCreate(['name' => 'The Pearl-Qatar'], ['region_id' => $dohaRegion->id, 'status' => true]);
            City::firstOrCreate(['name' => 'Lusail'], ['region_id' => $dohaRegion->id, 'status' => true]);
        }

        $dubaiRegion = Region::where('name', 'Dubai')->first();
        if ($dubaiRegion) {
            City::firstOrCreate(['name' => 'Jumeirah'], ['region_id' => $dubaiRegion->id, 'status' => true]);
            City::firstOrCreate(['name' => 'Downtown Dubai'], ['region_id' => $dubaiRegion->id, 'status' => true]);
            City::firstOrCreate(['name' => 'Dubai Marina'], ['region_id' => $dubaiRegion->id, 'status' => true]);
        }

        $muscatRegion = Region::where('name', 'Muscat')->first();
        if ($muscatRegion) {
            City::firstOrCreate(['name' => 'Muttrah'], ['region_id' => $muscatRegion->id, 'status' => true]);
            City::firstOrCreate(['name' => 'Al Seeb'], ['region_id' => $muscatRegion->id, 'status' => true]);
            City::firstOrCreate(['name' => 'Ruwi'], ['region_id' => $muscatRegion->id, 'status' => true]);
        }

        // 2. Seed Amenities
        $amenities = [
            // Hotel level
            ['name' => 'Free Wi-Fi', 'icon' => 'wifi', 'type' => 'hotel'],
            ['name' => 'Swimming Pool', 'icon' => 'droplet', 'type' => 'hotel'],
            ['name' => 'Fitness Center', 'icon' => 'dumbell', 'type' => 'hotel'],
            ['name' => 'Spa & Wellness', 'icon' => 'heart', 'type' => 'hotel'],
            ['name' => 'Restaurant & Bar', 'icon' => 'utensils', 'type' => 'hotel'],
            ['name' => '24-Hour Front Desk', 'icon' => 'clock', 'type' => 'hotel'],
            ['name' => 'Free Parking', 'icon' => 'car', 'type' => 'hotel'],
            ['name' => 'Airport Shuttle', 'icon' => 'plane', 'type' => 'hotel'],

            // Room level
            ['name' => 'Air Conditioning', 'icon' => 'wind', 'type' => 'room'],
            ['name' => 'Flat Screen TV', 'icon' => 'tv', 'type' => 'room'],
            ['name' => 'Mini Bar', 'icon' => 'coffee', 'type' => 'room'],
            ['name' => 'Private Balcony', 'icon' => 'sun', 'type' => 'room'],
            ['name' => 'Safe Deposit Box', 'icon' => 'shield', 'type' => 'room'],
            ['name' => 'Bathtub', 'icon' => 'bath', 'type' => 'room'],
            ['name' => 'Coffee Maker', 'icon' => 'cup-soda', 'type' => 'room'],
        ];

        $amenityModels = [];
        foreach ($amenities as $item) {
            $amenityModels[] = Amenity::firstOrCreate(
                ['name' => $item['name']],
                ['icon' => $item['icon'], 'type' => $item['type'], 'status' => true]
            );
        }

        // 3. Seed Hotels & Room Types
        $qatar = Country::where('code', 'QA')->first();
        $uae = Country::where('code', 'AE')->first();

        // Hotel 1 (Qatar - West Bay)
        if ($qatar && $dohaRegion) {
            $westBayCity = City::where('name', 'West Bay')->first();
            $hotel1 = Hotel::firstOrCreate(
                ['name' => 'The Ritz-Carlton Doha'],
                [
                    'description' => 'Experience the luxury five-star resort hotel in West Bay, Doha, featuring world-class spa, fine dining and private beach.',
                    'address' => 'West Bay Lagoon, Doha, Qatar',
                    'star_rating' => 5,
                    'country_id' => $qatar->id,
                    'region_id' => $dohaRegion->id,
                    'city_id' => $westBayCity ? $westBayCity->id : null,
                    'status' => true,
                ]
            );

            // Link hotel amenities
            $hotelAmenities = Amenity::where('type', 'hotel')->get()->pluck('id')->toArray();
            $hotel1->amenities()->sync($hotelAmenities);

            // Add Room Types for Hotel 1
            $roomTypesH1 = [
                [
                    'name' => 'Deluxe Room',
                    'description' => 'Spacious deluxe room with sea view, king size bed and private marble bathroom.',
                    'capacity_adults' => 2,
                    'capacity_children' => 1,
                    'base_price' => 250.00,
                    'status' => true,
                ],
                [
                    'name' => 'Executive Suite',
                    'description' => 'Luxury suite with separate living room, workspace, premium bath amenities and lounge access.',
                    'capacity_adults' => 3,
                    'capacity_children' => 2,
                    'base_price' => 450.00,
                    'status' => true,
                ]
            ];

            foreach ($roomTypesH1 as $rtData) {
                $rt = RoomType::firstOrCreate(
                    ['hotel_id' => $hotel1->id, 'name' => $rtData['name']],
                    $rtData
                );
                // Link some room amenities
                $roomAmenities = Amenity::where('type', 'room')->limit(4)->get()->pluck('id')->toArray();
                $rt->amenities()->sync($roomAmenities);
            }
        }

        // Hotel 2 (Dubai - Downtown)
        if ($uae && $dubaiRegion) {
            $downtownCity = City::where('name', 'Downtown Dubai')->first();
            $hotel2 = Hotel::firstOrCreate(
                ['name' => 'Armani Hotel Dubai'],
                [
                    'description' => 'Located inside the Burj Khalifa, Armani Hotel Dubai offers elegant and minimalist luxury accommodation with direct Mall access.',
                    'address' => 'Burj Khalifa, Downtown Dubai, UAE',
                    'star_rating' => 5,
                    'country_id' => $uae->id,
                    'region_id' => $dubaiRegion->id,
                    'city_id' => $downtownCity ? $downtownCity->id : null,
                    'status' => true,
                ]
            );

            // Link hotel amenities
            $hotelAmenities = Amenity::where('type', 'hotel')->limit(5)->get()->pluck('id')->toArray();
            $hotel2->amenities()->sync($hotelAmenities);

            // Add Room Types for Hotel 2
            $roomTypesH2 = [
                [
                    'name' => 'Armani Classic Room',
                    'description' => 'Designed by Giorgio Armani, featuring curved walls, tatami mats and iPad-controlled room features.',
                    'capacity_adults' => 2,
                    'capacity_children' => 0,
                    'base_price' => 400.00,
                    'status' => true,
                ],
                [
                    'name' => 'Armani Fountain Suite',
                    'description' => 'Exclusive suite facing the world-famous Dubai Fountain, featuring study room and dining alcove.',
                    'capacity_adults' => 2,
                    'capacity_children' => 2,
                    'base_price' => 750.00,
                    'status' => true,
                ]
            ];

            foreach ($roomTypesH2 as $rtData) {
                $rt = RoomType::firstOrCreate(
                    ['hotel_id' => $hotel2->id, 'name' => $rtData['name']],
                    $rtData
                );
                // Link some room amenities
                $roomAmenities = Amenity::where('type', 'room')->get()->pluck('id')->toArray();
                $rt->amenities()->sync($roomAmenities);
            }
        }
    }
}
