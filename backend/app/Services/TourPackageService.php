<?php

namespace App\Services;

use App\Models\Booking;
use App\Models\TourPackage;
use App\Models\TourPackageFaq;
use App\Repositories\TourPackageRepository;
use Illuminate\Support\Facades\DB;
use Spatie\MediaLibrary\HasMedia;

class TourPackageService extends BaseService
{
    public function __construct(TourPackageRepository $repository)
    {
        parent::__construct($repository);
    }

    public function create(array $data)
    {
        $faqs = $data['faqs'] ?? null;
        unset($data['faqs']);

        $package = parent::create($data);

        if (is_array($faqs)) {
            $this->syncFaqs($package->id, $faqs);
        }

        return $package->fresh(['country', 'region', 'category', 'faqs']);
    }

    public function update($id, array $data)
    {
        $faqs = $data['faqs'] ?? null;
        unset($data['faqs']);

        $package = $this->repository->find($id);
        $priceChanged = isset($data['price']) && (float) $data['price'] !== (float) $package->price;

        $updated = parent::update($id, $data);

        if (is_array($faqs)) {
            $this->syncFaqs($id, $faqs);
        }

        if ($priceChanged) {
            $updated->logActivity('price_updated', 'Package price was updated', [
                'old_price' => $package->price,
                'new_price' => $data['price'],
            ]);
        } else {
            $updated->logActivity('updated', 'Tour package details updated');
        }

        return $updated->fresh(['country', 'region', 'category', 'faqs']);
    }

    public function syncFaqs(int $packageId, array $faqs): void
    {
        TourPackageFaq::where('tour_package_id', $packageId)->delete();

        foreach ($faqs as $index => $faq) {
            if (empty($faq['question']) || empty($faq['answer'])) {
                continue;
            }
            TourPackageFaq::create([
                'tour_package_id' => $packageId,
                'question' => $faq['question'],
                'answer' => $faq['answer'],
                'sort_order' => $faq['sort_order'] ?? $index,
            ]);
        }
    }

    public function getWorkspace(int $id): TourPackage
    {
        return TourPackage::with([
            'country', 'region', 'category', 'itineraryDays', 'faqs',
            'tourProposal', 'activityLogs.user',
        ])->findOrFail($id);
    }

    public function getAnalytics(int $id): array
    {
        $package = TourPackage::findOrFail($id);

        $bookings = Booking::where('tour_package_id', $id);
        $totalRequests = (clone $bookings)->count();
        $confirmed = (clone $bookings)->where('status', 'confirmed')->count();
        $revenue = (clone $bookings)->whereIn('status', ['confirmed', 'completed'])->sum('total_price');

        $popularMonth = Booking::where('tour_package_id', $id)
            ->whereNotNull('booking_date')
            ->select(DB::raw('MONTH(booking_date) as month'), DB::raw('COUNT(*) as count'))
            ->groupBy('month')
            ->orderByDesc('count')
            ->first();

        $monthNames = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

        return [
            'views' => $package->views_count,
            'booking_requests' => $totalRequests,
            'confirmed_bookings' => $confirmed,
            'conversion_rate' => $package->views_count > 0
                ? round(($confirmed / $package->views_count) * 100, 1)
                : 0,
            'revenue' => (float) $revenue,
            'average_rating' => (float) $package->average_rating,
            'popular_travel_month' => $popularMonth
                ? ($monthNames[$popularMonth->month] ?? 'N/A')
                : 'N/A',
        ];
    }

    public function uploadGallery($id, array $files, $collectionName = 'gallery')
    {
        $record = $this->repository->find($id);
        if ($record instanceof HasMedia) {
            foreach ($files as $file) {
                $record->addMedia($file)->toMediaCollection($collectionName);
            }
            $record->logActivity('gallery_updated', 'Gallery images updated');
        }
        return $record;
    }

    public function removeGalleryImage($id, $mediaId)
    {
        $record = $this->repository->find($id);
        if ($record instanceof HasMedia) {
            $media = $record->media()->where('id', $mediaId)->first();
            if ($media) {
                $media->delete();
                $record->logActivity('gallery_updated', 'Gallery image removed');
            }
        }
    }

    public function publish(int $id): TourPackage
    {
        $package = $this->repository->find($id);
        $package->update(['visibility' => 'public', 'status' => true]);
        $package->logActivity('published', 'Tour package published');
        return $package;
    }

    public function archive(int $id): TourPackage
    {
        $package = $this->repository->find($id);
        $package->update(['visibility' => 'archived', 'status' => false]);
        $package->logActivity('archived', 'Tour package archived');
        return $package;
    }
}
