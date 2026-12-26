<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Region;
use App\Models\TourPackage;
use Illuminate\Http\Request;

class PublicController extends Controller
{
    /**
     * Helper to get high-quality curated Unsplash images for travel destinations and tours.
     */
    private function getUnsplashImage($name)
    {
        $name = strtolower($name);
        
        // Specific Package / Topic Names
        if (str_contains($name, 'safari') || str_contains($name, 'dune') || str_contains($name, 'desert')) {
            return 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=800&q=80'; // Qatar Inland Sea / Desert
        }
        if (str_contains($name, 'souq') || str_contains($name, 'waqif') || str_contains($name, 'spice')) {
            return 'https://images.unsplash.com/photo-1590075865003-e48277faa558?auto=format&fit=crop&w=800&q=80'; // Souq Waqif spice / market
        }
        if (str_contains($name, 'yacht') || str_contains($name, 'cruise') || str_contains($name, 'boat')) {
            return 'https://images.unsplash.com/photo-1544984243-ec57ea16fe25?auto=format&fit=crop&w=800&q=80'; // Yacht cruise
        }
        if (str_contains($name, 'grand mosque') || str_contains($name, 'sheikh zayed')) {
            return 'https://images.unsplash.com/photo-1542718610-a1d656d1884c?auto=format&fit=crop&w=800&q=80'; // Abu Dhabi Mosque
        }
        if (str_contains($name, 'muscat historical') || str_contains($name, 'muscat')) {
            return 'https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?auto=format&fit=crop&w=800&q=80'; // Muscat / Grand Mosque
        }
        if (str_contains($name, 'jebel akhdar') || str_contains($name, 'mountain') || str_contains($name, 'trek') || str_contains($name, 'hiking')) {
            return 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80'; // Mountains
        }
        if (str_contains($name, 'kayak') || str_contains($name, 'mangrove')) {
            return 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80'; // Mangrove kayaking
        }
        if (str_contains($name, 'katara') || str_contains($name, 'village') || str_contains($name, 'explorer')) {
            return 'https://images.unsplash.com/photo-1599946347371-68eb71b16afc?auto=format&fit=crop&w=800&q=80'; // Katara architecture
        }
        if (str_contains($name, 'burj khalifa') || str_contains($name, 'fountain')) {
            return 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80'; // Burj Khalifa / Dubai
        }
        if (str_contains($name, 'salalah') || str_contains($name, 'monsoon') || str_contains($name, 'waterfall')) {
            return 'https://images.unsplash.com/photo-1433832597046-4f10e10ac764?auto=format&fit=crop&w=800&q=80'; // Salalah / Waterfalls
        }

        // Regions / Locations
        if (str_contains($name, 'doha')) {
            return 'https://images.unsplash.com/photo-1580674684081-7617fbf3d745?auto=format&fit=crop&w=800&q=80'; // Doha skyline
        }
        if (str_contains($name, 'dubai')) {
            return 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80'; // Dubai Marina
        }
        if (str_contains($name, 'muscat') || str_contains($name, 'oman')) {
            return 'https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&w=800&q=80'; // Oman / Wadi Shab
        }

        // Categories
        if (str_contains($name, 'adventure')) {
            return 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=800&q=80'; // Dune bashing
        }
        if (str_contains($name, 'cultural') || str_contains($name, 'heritage')) {
            return 'https://images.unsplash.com/photo-1590075865003-e48277faa558?auto=format&fit=crop&w=800&q=80'; // Cultural souq
        }
        if (str_contains($name, 'luxury')) {
            return 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80'; // Luxury travel / resort
        }
        if (str_contains($name, 'nature')) {
            return 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=800&q=80'; // Nature green forest
        }

        // Fallback
        return 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80'; // Beach
    }

    /**
     * Helper to get high-quality gallery images for details view.
     */
    private function getUnsplashGallery($name)
    {
        $name = strtolower($name);
        
        if (str_contains($name, 'safari') || str_contains($name, 'dune') || str_contains($name, 'desert')) {
            return [
                'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=800&q=80',
                'https://images.unsplash.com/photo-1473580044384-7ba9967e16a0?auto=format&fit=crop&w=800&q=80',
                'https://images.unsplash.com/photo-1530866495561-507c9faab2ed?auto=format&fit=crop&w=800&q=80',
            ];
        }
        if (str_contains($name, 'yacht') || str_contains($name, 'cruise')) {
            return [
                'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?auto=format&fit=crop&w=800&q=80',
                'https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&w=800&q=80',
                'https://images.unsplash.com/photo-1544984243-ec57ea16fe25?auto=format&fit=crop&w=800&q=80',
            ];
        }
        if (str_contains($name, 'mosque') || str_contains($name, 'historical') || str_contains($name, 'souq') || str_contains($name, 'cultural')) {
            return [
                'https://images.unsplash.com/photo-1599946347371-68eb71b16afc?auto=format&fit=crop&w=800&q=80',
                'https://images.unsplash.com/photo-1590075865003-e48277faa558?auto=format&fit=crop&w=800&q=80',
                'https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?auto=format&fit=crop&w=800&q=80',
            ];
        }
        if (str_contains($name, 'trek') || str_contains($name, 'hiking') || str_contains($name, 'mountain') || str_contains($name, 'monsoon') || str_contains($name, 'kayak')) {
            return [
                'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
                'https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&w=800&q=80',
                'https://images.unsplash.com/photo-1433832597046-4f10e10ac764?auto=format&fit=crop&w=800&q=80',
            ];
        }

        // Fallbacks
        return [
            'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1473116763269-255ea742f5f6?auto=format&fit=crop&w=800&q=80',
        ];
    }

    /**
     * Helper to get descriptions for regions.
     */
    private function getRegionDescription($name)
    {
        $name = strtolower($name);
        if (str_contains($name, 'doha')) {
            return 'The modern capital of Qatar, blending traditional souqs with cutting-edge futuristic architecture and luxury island resorts.';
        }
        if (str_contains($name, 'dubai')) {
            return 'A global city of hyper-modern wonders, luxury shopping, legendary high-rises, and stunning yacht cruises along the Arabian Gulf.';
        }
        if (str_contains($name, 'muscat')) {
            return 'The historic port capital of Oman, flanked by rugged mountains and the beautiful gulf, rich in heritage, forts, and grand mosques.';
        }
        return 'Discover beautiful sights, luxury activities, and stunning views in this premium travel destination.';
    }

    /**
     * GET /home
     */
    public function home()
    {
        $hero = [
            'title' => \App\Models\Setting::getValue('hero_title', 'Unveiling the Wonders of Qatar & The GCC'),
            'subtitle' => \App\Models\Setting::getValue('hero_subtitle', 'Discover pristine beaches, soaring dunes, vibrant souqs, and ultra-luxury escapes tailored to you.'),
            'image' => \App\Models\Setting::getValue('hero_image', 'https://images.unsplash.com/photo-1580674684081-7617fbf3d745?auto=format&fit=crop&w=1920&q=80'),
            'ctaText' => 'Explore Packages',
            'ctaLink' => '/packages'
        ];

        // Fetch active regions (destinations)
        $regions = Region::where('status', true)->get()->map(function ($region) {
            return [
                'id' => $region->id,
                'name' => $region->name,
                'slug' => $region->slug,
                'image' => $this->getUnsplashImage($region->name),
                'description' => $this->getRegionDescription($region->name),
            ];
        });

        // Fetch featured packages
        $packages = TourPackage::publicOnly()
            ->where('featured', true)
            ->with(['category', 'region'])
            ->get()
            ->map(function ($pkg) {
                return [
                    'id' => $pkg->id,
                    'name' => $pkg->name,
                    'slug' => $pkg->slug,
                    'image' => $pkg->thumbnail ?? $this->getUnsplashImage($pkg->name),
                    'price' => (string) $pkg->price,
                    'duration' => (int) $pkg->duration,
                    'duration_type' => $pkg->duration_type ?? 'days',
                    'overview' => $pkg->overview,
                    'category' => $pkg->category ? $pkg->category->name : 'Adventure',
                ];
            });

        return response()->json([
            'hero' => $hero,
            'featuredDestinations' => $regions,
            'featuredPackages' => $packages,
        ]);
    }

    /**
     * GET /categories
     */
    public function categories()
    {
        $categories = Category::where('status', true)->get()->map(function ($cat) {
            return [
                'id' => $cat->id,
                'name' => $cat->name,
                'slug' => $cat->slug,
                'description' => $cat->description ?? 'Premium tour packages crafted for your style.',
                'image' => $this->getUnsplashImage($cat->name),
                'status' => (bool) $cat->status,
            ];
        });

        return response()->json([
            'data' => $categories
        ]);
    }

    /**
     * GET /destinations
     */
    public function destinations()
    {
        $destinations = Region::where('status', true)->get()->map(function ($region) {
            return [
                'id' => $region->id,
                'name' => $region->name,
                'slug' => $region->slug,
                'image' => $this->getUnsplashImage($region->name),
                'description' => $this->getRegionDescription($region->name),
                'status' => (bool) $region->status,
            ];
        });

        return response()->json([
            'data' => $destinations
        ]);
    }

    /**
     * GET /packages
     */
    public function packages(Request $request)
    {
        $query = TourPackage::publicOnly()->with(['category', 'region', 'country']);

        if ($request->filled('category')) {
            $query->whereHas('category', function ($q) use ($request) {
                $q->where('slug', $request->input('category'));
            });
        }

        if ($request->filled('destination')) {
            $query->whereHas('region', function ($q) use ($request) {
                $q->where('slug', $request->input('destination'));
            });
        }

        if ($request->filled('search')) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('overview', 'like', "%{$search}%");
            });
        }

        // Apply sorting
        if ($request->filled('sort')) {
            $sort = $request->input('sort');
            if ($sort === 'price_asc') {
                $query->orderBy('price', 'asc');
            } elseif ($sort === 'price_desc') {
                $query->orderBy('price', 'desc');
            } elseif ($sort === 'duration_asc') {
                $query->orderBy('duration', 'asc');
            } elseif ($sort === 'duration_desc') {
                $query->orderBy('duration', 'desc');
            } else {
                $query->orderBy('created_at', 'desc');
            }
        } else {
            $query->orderBy('created_at', 'desc');
        }

        $paginator = $query->paginate(6);

        $items = collect($paginator->items())->map(function ($pkg) {
            return [
                'id' => $pkg->id,
                'name' => $pkg->name,
                'slug' => $pkg->slug,
                'overview' => $pkg->overview,
                'price' => (string) $pkg->price,
                'duration' => (int) $pkg->duration,
                'duration_type' => $pkg->duration_type ?? 'days',
                'category' => $pkg->category ? $pkg->category->name : 'General',
                'category_slug' => $pkg->category ? $pkg->category->slug : 'general',
                'destination' => $pkg->region ? $pkg->region->name : 'Doha',
                'destination_slug' => $pkg->region ? $pkg->region->slug : 'doha',
                'thumbnail' => $pkg->thumbnail ?? ($pkg->gallery[0]['url'] ?? $this->getUnsplashImage($pkg->name)),
            ];
        });

        return response()->json([
            'data' => $items,
            'current_page' => $paginator->currentPage(),
            'last_page' => $paginator->lastPage(),
            'total' => $paginator->total(),
        ]);
    }

    /**
     * GET /packages/{slug}
     */
    public function packageDetail(Request $request, $slug)
    {
        $proposalToken = $request->query('proposal');
        $isValidProposal = false;

        if ($proposalToken) {
            $isValidProposal = \App\Models\TourProposal::where('secure_token', $proposalToken)
                ->where('is_active', true)
                ->exists();
        }

        $query = TourPackage::where('slug', $slug);

        if (!$isValidProposal) {
            $query->publicOnly();
        }

        $pkg = $query->with(['category', 'region', 'country', 'itineraryDays', 'faqs'])
            ->first();

        if (!$pkg) {
            return response()->json(['message' => 'Tour package not found'], 404);
        }

        $pkg->trackEvent('view', $request->ip(), $request->userAgent());

        // Get unsplash gallery images if Spatie collection is empty
        $galleryImages = collect();
        if ($pkg->gallery && count($pkg->gallery) > 0) {
            $galleryImages = collect($pkg->gallery)->map(function ($media, $index) {
                return [
                    'id' => $media['id'],
                    'url' => $media['url'],
                    'name' => 'Gallery Image ' . ($index + 1),
                ];
            });
        } else {
            $galleryUrls = $this->getUnsplashGallery($pkg->name);
            foreach ($galleryUrls as $index => $url) {
                $galleryImages->push([
                    'id' => $index + 1000,
                    'url' => $url,
                    'name' => 'Gallery Image ' . ($index + 1),
                ]);
            }
        }

        // Map itinerary
        $itinerary = $pkg->itineraryDays->map(function ($day) use ($pkg) {
            $dayGallery = $day->gallery && count($day->gallery) > 0
                ? collect($day->gallery)->map(fn ($m) => ['id' => $m['id'], 'url' => $m['url']])->all()
                : [[
                    'id' => $day->id + 2000,
                    'url' => $this->getUnsplashImage($pkg->name . ' Day ' . $day->day_number),
                ]];

            return [
                'day_number' => (int) $day->day_number,
                'sort_order' => (int) ($day->sort_order ?? $day->day_number),
                'title' => $day->title,
                'time' => $day->time,
                'description' => $day->description,
                'location' => $day->location,
                'meals' => $day->meals ?? [],
                'accommodation' => $day->accommodation ?? '',
                'notes' => $day->notes,
                'gallery' => $dayGallery,
            ];
        });

        $faqs = $pkg->faqs->map(fn ($f) => [
            'id' => $f->id,
            'question' => $f->question,
            'answer' => $f->answer,
            'sort_order' => $f->sort_order,
        ]);

        $detail = [
            'id' => $pkg->id,
            'name' => $pkg->name,
            'slug' => $pkg->slug,
            'overview' => $pkg->overview,
            'short_description' => $pkg->short_description ?? $pkg->overview,
            'long_description' => $pkg->long_description ?? $pkg->overview,
            'price' => (string) $pkg->price,
            'effective_price' => (string) $pkg->effective_price,
            'child_price' => $pkg->child_price ? (string) $pkg->child_price : null,
            'private_tour_price' => $pkg->private_tour_price ? (string) $pkg->private_tour_price : null,
            'discount_type' => $pkg->discount_type,
            'discount_value' => $pkg->discount_value ? (string) $pkg->discount_value : null,
            'currency' => $pkg->currency ?? 'QAR',
            'duration' => (int) $pkg->duration,
            'duration_type' => $pkg->duration_type ?? 'days',
            'tour_type' => $pkg->tour_type ?? 'group',
            'best_time' => $pkg->best_time,
            'difficulty' => $pkg->difficulty ?? 'easy',
            'languages' => $pkg->languages ?? ['English'],
            'group_size_min' => $pkg->group_size_min,
            'group_size_max' => $pkg->group_size_max,
            'pickup_location' => $pkg->pickup_location,
            'cancellation_policy' => $pkg->cancellation_policy,
            'perfect_for' => $pkg->perfect_for ?? [],
            'average_rating' => (float) $pkg->average_rating,
            'featured' => (bool) $pkg->featured,
            'highlights' => $pkg->highlights ?? [],
            'inclusions' => $pkg->inclusions ?? [],
            'exclusions' => $pkg->exclusions ?? [],
            'faqs' => $faqs,
            'category' => $pkg->category ? $pkg->category->name : 'General',
            'category_slug' => $pkg->category ? $pkg->category->slug : 'general',
            'destination' => $pkg->region ? $pkg->region->name : 'Doha',
            'destination_slug' => $pkg->region ? $pkg->region->slug : 'doha',
            'country' => $pkg->country ? $pkg->country->name : 'Qatar',
            'map_lat' => $pkg->map_lat,
            'map_lng' => $pkg->map_lng,
            'map_route' => $pkg->map_route ?? [],
            'thumbnail' => $pkg->thumbnail ?? ($pkg->gallery[0]['url'] ?? $this->getUnsplashImage($pkg->name)),
            'gallery' => $galleryImages,
            'itinerary' => $itinerary,
            'seo_title' => $pkg->seo_title ?? '',
            'seo_description' => $pkg->seo_description ?? '',
            'seo_keywords' => $pkg->seo_keywords ?? '',
            'og_image' => $pkg->og_image ?? $pkg->thumbnail,
        ];

        // Fetch related packages from the same category/region
        $related = TourPackage::publicOnly()
            ->where('id', '!=', $pkg->id)
            ->where(function ($q) use ($pkg) {
                $q->where('category_id', $pkg->category_id)
                  ->orWhere('region_id', $pkg->region_id);
            })
            ->with('category')
            ->limit(3)
            ->get()
            ->map(function ($r) {
                return [
                    'id' => $r->id,
                    'name' => $r->name,
                    'slug' => $r->slug,
                    'price' => (string) $r->price,
                    'duration' => (int) $r->duration,
                    'duration_type' => $r->duration_type ?? 'days',
                    'thumbnail' => $r->thumbnail ?? ($r->gallery[0]['url'] ?? $this->getUnsplashImage($r->name)),
                    'category' => $r->category ? $r->category->name : 'General',
                ];
            });

        return response()->json([
            'data' => $detail,
            'related' => $related,
        ]);
    }

    /**
     * POST /contact
     */
    public function contactSubmit(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'phone' => 'nullable|string|max:50',
            'subject' => 'required|string|max:255',
            'message' => 'required|string',
        ]);

        return response()->json([
            'message' => 'Your message has been received! Our team will get back to you shortly.'
        ]);
    }

    /**
     * GET /settings
     */
    public function settings()
    {
        $settings = \App\Models\Setting::all()->pluck('value', 'key');
        return response()->json($settings);
    }
}
