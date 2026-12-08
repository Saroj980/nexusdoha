<?php

namespace App\Services;

use App\Repositories\ItineraryDayRepository;
use Spatie\MediaLibrary\HasMedia;
use Illuminate\Support\Facades\DB;

class ItineraryDayService extends BaseService
{
    public function __construct(ItineraryDayRepository $repository)
    {
        parent::__construct($repository);
    }

    public function reorderDays(int $tourPackageId, array $orderedIds)
    {
        return DB::transaction(function () use ($tourPackageId, $orderedIds) {
            foreach ($orderedIds as $index => $id) {
                $day = $this->repository->find($id);
                if ($day && (int) $day->tour_package_id === (int) $tourPackageId) {
                    $day->day_number = $index + 1;
                    $day->save();
                }
            }
            return true;
        });
    }

    public function uploadGallery($id, array $files, $collectionName = 'gallery')
    {
        $record = $this->repository->find($id);
        if ($record instanceof HasMedia) {
            foreach ($files as $file) {
                $record->addMedia($file)->toMediaCollection($collectionName);
            }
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
            }
        }
    }
}
