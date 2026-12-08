<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Country;
use App\Models\Region;
use App\Models\Category;
use App\Models\TourPackage;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Call RoleSeeder first
        $this->call([
            RoleSeeder::class,
        ]);

        // 1. Seed Countries
        $qatar = Country::firstOrCreate(['code' => 'QA'], ['name' => 'Qatar', 'status' => true]);
        $uae = Country::firstOrCreate(['code' => 'AE'], ['name' => 'United Arab Emirates', 'status' => true]);
        $oman = Country::firstOrCreate(['code' => 'OM'], ['name' => 'Oman', 'status' => true]);

        // 2. Seed Regions
        $doha = Region::firstOrCreate(['name' => 'Doha'], ['country_id' => $qatar->id, 'status' => true]);
        $dubai = Region::firstOrCreate(['name' => 'Dubai'], ['country_id' => $uae->id, 'status' => true]);
        $muscat = Region::firstOrCreate(['name' => 'Muscat'], ['country_id' => $oman->id, 'status' => true]);

        // 3. Seed Categories
        $adventure = Category::firstOrCreate(['name' => 'Adventure'], ['description' => 'Thrilling desert safari, dune bashing, kayaking and more.', 'status' => true]);
        $cultural = Category::firstOrCreate(['name' => 'Cultural'], ['description' => 'Immersive historical and cultural tours, museums, and marketplaces.', 'status' => true]);
        $luxury = Category::firstOrCreate(['name' => 'Luxury'], ['description' => 'Premium yacht cruises, fine dining, and five-star experiences.', 'status' => true]);
        $nature = Category::firstOrCreate(['name' => 'Nature'], ['description' => 'Scenic landscapes, mountain hikes, and natural reserve excursions.', 'status' => true]);

        // 4. Seed Tour Packages
        $packages = [
            [
                'name' => 'Doha Desert Safari & Dune Bashing',
                'country_id' => $qatar->id,
                'region_id' => $doha->id,
                'category_id' => $adventure->id,
                'duration' => 2,
                'overview' => 'Experience the thrilling dunes of Qatar with dune bashing, camel riding, and a relaxing evening at a luxury inland sea camp.',
                'highlights' => ['4x4 Dune Bashing', 'Camel Riding', 'Inland Sea Sunset View', 'Traditional BBQ Dinner'],
                'price' => 250.00,
                'inclusions' => ['Round-trip transportation', 'Professional tour guide', 'Water and soft drinks', 'BBQ dinner'],
                'exclusions' => ['Personal expenses', 'Tips for guide and driver'],
                'featured' => true,
                'status' => true,
                'seo_title' => 'Adventure Desert Safari in Doha, Qatar',
                'seo_description' => 'Book the best Doha desert safari and dune bashing package. Camel rides, sunset views, and BBQ included.',
                'seo_keywords' => 'doha desert safari, dune bashing qatar, inland sea camel ride',
            ],
            [
                'name' => 'Cultural Treasures of Souq Waqif',
                'country_id' => $qatar->id,
                'region_id' => $doha->id,
                'category_id' => $cultural->id,
                'duration' => 1,
                'overview' => 'Wander through the historic alleys of Souq Waqif. Discover traditional perfumes, falconry, hand-woven textiles, and vibrant spice shops.',
                'highlights' => ['Falcon Market Visit', 'Spice Market Tasting', 'Gold Souq Tour', 'Traditional Qatari Coffee'],
                'price' => 75.00,
                'inclusions' => ['Local guide', 'Falcon market entry', 'Qatari coffee and tea'],
                'exclusions' => ['Lunch/dinner', 'Shopping purchases'],
                'featured' => false,
                'status' => true,
                'seo_title' => 'Souq Waqif Cultural Tour Doha',
                'seo_description' => 'Discover the rich history, falcon markets, and vibrant spices of Souq Waqif in Doha.',
                'seo_keywords' => 'souq waqif, doha cultural tour, falcon market qatar',
            ],
            [
                'name' => 'Dubai Luxury Yacht Cruise',
                'country_id' => $uae->id,
                'region_id' => $dubai->id,
                'category_id' => $luxury->id,
                'duration' => 1,
                'overview' => 'Sail along the Dubai Marina and Palm Jumeirah in a private luxury yacht, enjoying world-class service and dynamic views.',
                'highlights' => ['Dubai Marina skyline views', 'Palm Jumeirah cruise', 'Private yacht service', 'Gourmet refreshments'],
                'price' => 600.00,
                'inclusions' => ['Yacht rental', 'Professional crew', 'Refreshments and snacks', 'Safety equipment'],
                'exclusions' => ['Alcoholic beverages', 'Hotel transfer'],
                'featured' => true,
                'status' => true,
                'seo_title' => 'Private Luxury Yacht Cruise Dubai',
                'seo_description' => 'Charter a luxury private yacht in Dubai Marina. Palm Jumeirah cruise with five-star catering options.',
                'seo_keywords' => 'dubai yacht charter, luxury yacht cruise dubai marina',
            ],
            [
                'name' => 'Muscat Historical Tour',
                'country_id' => $oman->id,
                'region_id' => $muscat->id,
                'category_id' => $cultural->id,
                'duration' => 3,
                'overview' => 'Explore the rich heritage of Muscat. Visit the grand Sultan Qaboos Mosque, Al Jalali & Al Mirani forts, and the Muttrah Souq.',
                'highlights' => ['Sultan Qaboos Grand Mosque', 'Royal Opera House Muscat', 'Muttrah Souq shopping', 'Muttrah Fort viewpoint'],
                'price' => 350.00,
                'inclusions' => ['3 nights hotel stay', 'Guided city tour', 'Daily breakfast', 'Entry fees to museums'],
                'exclusions' => ['International flights', 'Dinners'],
                'featured' => false,
                'status' => true,
                'seo_title' => 'Muscat 3-Day Historical Tour',
                'seo_description' => 'Experience the rich culture of Muscat, Oman. Visit the Grand Mosque, Royal Opera House, and Muttrah Souq.',
                'seo_keywords' => 'muscat cultural tour, sultan qaboos mosque, oman tourist spots',
            ],
            [
                'name' => 'Jebel Akhdar Nature Trek',
                'country_id' => $oman->id,
                'region_id' => $muscat->id,
                'category_id' => $nature->id,
                'duration' => 4,
                'overview' => 'Trek the beautiful green mountain of Oman. Walk along terrace farms, stone villages, and take in the cool mountain climate.',
                'highlights' => ['Terraced Fruit Gardens', 'Diana\'s Viewpoint', 'Hiking local canyons', 'Traditional Omani village stay'],
                'price' => 450.00,
                'inclusions' => ['Professional mountain guide', 'Mountain accommodation', 'All meals', '4x4 transfer from Muscat'],
                'exclusions' => ['Hiking gear', 'Travel insurance'],
                'featured' => true,
                'status' => true,
                'seo_title' => 'Jebel Akhdar Hiking & Nature Trek Oman',
                'seo_description' => 'Book a 4-day trek to Jebel Akhdar mountain in Oman. Walk through rose farms and terraced gardens.',
                'seo_keywords' => 'jebel akhdar trek, oman mountain hiking, green mountain tour',
            ],
            [
                'name' => 'Al Thakira Mangrove Kayaking',
                'country_id' => $qatar->id,
                'region_id' => $doha->id,
                'category_id' => $nature->id,
                'duration' => 1,
                'overview' => 'Kayaking through the rich mangrove forests of Al Thakira. Learn about local marine wildlife and migratory birds.',
                'highlights' => ['Kayaking in natural canals', 'Flamingo & bird watching', 'Purple Island visit', 'Relaxing beach break'],
                'price' => 95.00,
                'inclusions' => ['Kayaking equipment', 'Certified guide', 'Water and fruit snacks'],
                'exclusions' => ['Lunch', 'Wet suits'],
                'featured' => false,
                'status' => true,
                'seo_title' => 'Al Thakira Mangrove Kayaking Qatar',
                'seo_description' => 'Explore Al Thakira mangrove forests by kayak. Spot flamingos, migratory birds, and visit Purple Island.',
                'seo_keywords' => 'mangrove kayaking qatar, al thakira kayak, purple island',
            ],
            [
                'name' => 'Katara Cultural Village Explorer',
                'country_id' => $qatar->id,
                'region_id' => $doha->id,
                'category_id' => $cultural->id,
                'duration' => 1,
                'overview' => 'Immerse yourself in Katara Cultural Village, featuring an amphitheater, mosque, opera house, and art galleries.',
                'highlights' => ['Katara Amphitheater', 'Golden Masjid', 'Katara Hills park', 'Art gallery visit'],
                'price' => 50.00,
                'inclusions' => ['Guided walking tour', 'Entrance tickets', 'Local guide'],
                'exclusions' => ['Transportation', 'Meals'],
                'featured' => false,
                'status' => true,
                'seo_title' => 'Katara Cultural Village Tour Doha',
                'seo_description' => 'Walk through the stunning architecture, galleries, and amphitheater of Katara Cultural Village.',
                'seo_keywords' => 'katara cultural village, katara hills, golden masjid doha',
            ],
            [
                'name' => 'Dubai Burj Khalifa & Fountain Dinner',
                'country_id' => $uae->id,
                'region_id' => $dubai->id,
                'category_id' => $luxury->id,
                'duration' => 1,
                'overview' => 'Climb to the 124th floor of Burj Khalifa, followed by a premium multi-course dinner overlooking the famous Dubai Fountains.',
                'highlights' => ['Burj Khalifa 124th floor entry', 'Dubai Mall aquarium pass', 'Fountain-view dining', 'VIP fast-track access'],
                'price' => 180.00,
                'inclusions' => ['At the Top entry ticket', '3-course dinner', 'Transfer from hotel'],
                'exclusions' => ['Drinks not in menu', 'Tips'],
                'featured' => false,
                'status' => true,
                'seo_title' => 'Burj Khalifa Ticket & Fountain Dinner',
                'seo_description' => 'Combine your Burj Khalifa visit with a luxury fountain-side dinner at Dubai Mall.',
                'seo_keywords' => 'burj khalifa ticket, dubai fountain dinner, luxury dubai tour',
            ],
            [
                'name' => 'Abu Dhabi Grand Mosque & Louvre Day Tour',
                'country_id' => $uae->id,
                'region_id' => $dubai->id,
                'category_id' => $cultural->id,
                'duration' => 1,
                'overview' => 'Visit two of Abu Dhabi\'s modern landmarks: the majestic Sheikh Zayed Grand Mosque and the Louvre Abu Dhabi art museum.',
                'highlights' => ['Sheikh Zayed Grand Mosque tour', 'Louvre Abu Dhabi entry', 'Yas Island drive-by', 'Scenic Abu Dhabi Corniche walk'],
                'price' => 150.00,
                'inclusions' => ['Round-trip transfer from Dubai', 'Louvre entry ticket', 'Certified guide'],
                'exclusions' => ['Lunch', 'Personal expenses'],
                'featured' => false,
                'status' => true,
                'seo_title' => 'Abu Dhabi Mosque & Louvre Tour from Dubai',
                'seo_description' => 'Take a day trip from Dubai to Abu Dhabi. Visit the Sheikh Zayed Grand Mosque and Louvre Museum.',
                'seo_keywords' => 'abu dhabi tour from dubai, grand mosque ticket, louvre abu dhabi',
            ],
            [
                'name' => 'Salalah Monsoon & Waterfall Experience',
                'country_id' => $oman->id,
                'region_id' => $muscat->id,
                'category_id' => $nature->id,
                'duration' => 5,
                'overview' => 'Travel to Salalah during the Khareef (monsoon) season. Discover lush green valleys, springs, and spectacular mountain waterfalls.',
                'highlights' => ['Khareef season waterfalls', 'Wadi Darbat spring boating', 'Mughsail blowholes beach', 'Frankincense land museum'],
                'price' => 550.00,
                'inclusions' => ['4 nights resort stay', 'Guided sightseeing tours', 'Airport transfers', 'Daily lunch & breakfast'],
                'exclusions' => ['International flights', 'Dinner'],
                'featured' => true,
                'status' => true,
                'seo_title' => 'Salalah Khareef Monsoon Tour Oman',
                'seo_description' => 'Explore the lush green waterfalls and wadis of Salalah, Oman during the Khareef monsoon season.',
                'seo_keywords' => 'salalah monsoon tour, wadi darbat waterfalls, khareef season oman',
            ],
        ];

        foreach ($packages as $pkgData) {
            $package = TourPackage::firstOrCreate(
                ['name' => $pkgData['name']],
                $pkgData
            );

            // Seed itinerary days for this package if not already seeded
            if ($package->itineraryDays()->count() === 0) {
                for ($i = 1; $i <= $package->duration; $i++) {
                    \App\Models\ItineraryDay::create([
                        'tour_package_id' => $package->id,
                        'day_number' => $i,
                        'title' => "Day {$i}: Highlights and Activities",
                        'description' => "Detailed schedule for Day {$i}. Enjoy sightseeing tour of the local attractions, guided experience with premium guides, and local cuisine tasting sessions.",
                        'meals' => $i % 2 === 0 ? ['Breakfast', 'Lunch'] : ['Breakfast', 'Dinner'],
                        'accommodation' => 'Luxury Boutique Resort / Desert Luxury Camp',
                    ]);
                }
            }
        }

        // 5. Seed Settings
        $defaultSettings = [
            'contact_email' => 'concierge@nexusdoha.com',
            'contact_phone' => '+974 4400 1234',
            'contact_address' => "Level 22, Tornado Tower\nWest Bay, Doha, Qatar",
            'about_us_summary' => 'Curating uncompromising luxury travel experiences across Qatar and the GCC.',
            'hero_title' => 'Unveiling the Wonders of Qatar & The GCC',
            'hero_subtitle' => 'Discover pristine beaches, soaring dunes, vibrant souqs, and ultra-luxury escapes tailored to you.',
            'hero_image' => 'https://images.unsplash.com/photo-1580674684081-7617fbf3d745?auto=format&fit=crop&w=1920&q=80',
            'social_facebook' => '#',
            'social_twitter' => '#',
            'social_instagram' => '#',
            'social_linkedin' => '#',
        ];

        foreach ($defaultSettings as $key => $val) {
            \App\Models\Setting::firstOrCreate(
                ['key' => $key],
                ['value' => $val]
            );
        }
    }
}
